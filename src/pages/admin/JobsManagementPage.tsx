import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Loader2, GripVertical, Briefcase, Phone, Mail, MessageCircle, Save, Settings } from 'lucide-react';

interface Job {
  id: string;
  title_en: string;
  title_ar: string | null;
  requirements_en: string | null;
  requirements_ar: string | null;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

interface CareerSettings {
  id: string;
  apply_button_type: string;
  phone_number: string | null;
  email: string | null;
  apply_button_text_en: string | null;
  apply_button_text_ar: string | null;
  updated_at: string;
}

const JobsManagementPage = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  
  const [formData, setFormData] = useState({
    title_en: '',
    title_ar: '',
    requirements_en: '',
    requirements_ar: '',
    is_active: true
  });

  // Career Settings State
  const [careerSettings, setCareerSettings] = useState<CareerSettings | null>(null);
  const [settingsLoading, setSettingsLoading] = useState(true);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsFormData, setSettingsFormData] = useState({
    apply_button_type: 'email',
    phone_number: '',
    email: '',
    apply_button_text_en: 'Apply Now',
    apply_button_text_ar: 'قدم الآن'
  });

  const fetchJobs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .order('display_order', { ascending: true });
    
    if (error) {
      toast.error('Failed to fetch jobs');
      console.error(error);
    } else {
      setJobs(data || []);
    }
    setLoading(false);
  };

  const fetchSettings = async () => {
    setSettingsLoading(true);
    const { data, error } = await supabase
      .from('career_settings')
      .select('*')
      .limit(1)
      .maybeSingle();
    
    if (error) {
      toast.error('Failed to fetch career settings');
      console.error(error);
    } else if (data) {
      setCareerSettings(data);
      setSettingsFormData({
        apply_button_type: data.apply_button_type || 'email',
        phone_number: data.phone_number || '',
        email: data.email || '',
        apply_button_text_en: data.apply_button_text_en || 'Apply Now',
        apply_button_text_ar: data.apply_button_text_ar || 'قدم الآن'
      });
    }
    setSettingsLoading(false);
  };

  useEffect(() => {
    fetchJobs();
    fetchSettings();
  }, []);

  const resetForm = () => {
    setFormData({
      title_en: '',
      title_ar: '',
      requirements_en: '',
      requirements_ar: '',
      is_active: true
    });
    setEditingJob(null);
  };

  const openEditDialog = (job: Job) => {
    setEditingJob(job);
    setFormData({
      title_en: job.title_en,
      title_ar: job.title_ar || '',
      requirements_en: job.requirements_en || '',
      requirements_ar: job.requirements_ar || '',
      is_active: job.is_active
    });
    setDialogOpen(true);
  };

  const openNewDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.title_en.trim()) {
      toast.error('English title is required');
      return;
    }

    setSaving(true);
    
    if (editingJob) {
      const { error } = await supabase
        .from('jobs')
        .update({
          title_en: formData.title_en,
          title_ar: formData.title_ar || null,
          requirements_en: formData.requirements_en || null,
          requirements_ar: formData.requirements_ar || null,
          is_active: formData.is_active
        })
        .eq('id', editingJob.id);
      
      if (error) {
        toast.error('Failed to update job');
        console.error(error);
      } else {
        toast.success('Job updated successfully');
        setDialogOpen(false);
        fetchJobs();
      }
    } else {
      const maxOrder = jobs.length > 0 ? Math.max(...jobs.map(j => j.display_order)) : 0;
      const { error } = await supabase
        .from('jobs')
        .insert({
          title_en: formData.title_en,
          title_ar: formData.title_ar || null,
          requirements_en: formData.requirements_en || null,
          requirements_ar: formData.requirements_ar || null,
          is_active: formData.is_active,
          display_order: maxOrder + 1
        });
      
      if (error) {
        toast.error('Failed to create job');
        console.error(error);
      } else {
        toast.success('Job created successfully');
        setDialogOpen(false);
        fetchJobs();
      }
    }
    
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    
    const { error } = await supabase.from('jobs').delete().eq('id', id);
    
    if (error) {
      toast.error('Failed to delete job');
      console.error(error);
    } else {
      toast.success('Job deleted successfully');
      fetchJobs();
    }
  };

  const toggleActive = async (job: Job) => {
    const { error } = await supabase
      .from('jobs')
      .update({ is_active: !job.is_active })
      .eq('id', job.id);
    
    if (error) {
      toast.error('Failed to update job status');
    } else {
      fetchJobs();
    }
  };

  const handleSettingsSave = async () => {
    if (settingsFormData.apply_button_type === 'email' && !settingsFormData.email.trim()) {
      toast.error('Email is required for email button type');
      return;
    }
    if ((settingsFormData.apply_button_type === 'call' || settingsFormData.apply_button_type === 'whatsapp') && !settingsFormData.phone_number.trim()) {
      toast.error('Phone number is required for call/WhatsApp button type');
      return;
    }

    setSettingsSaving(true);
    
    if (careerSettings) {
      const { error } = await supabase
        .from('career_settings')
        .update({
          apply_button_type: settingsFormData.apply_button_type,
          phone_number: settingsFormData.phone_number || null,
          email: settingsFormData.email || null,
          apply_button_text_en: settingsFormData.apply_button_text_en || 'Apply Now',
          apply_button_text_ar: settingsFormData.apply_button_text_ar || 'قدم الآن'
        })
        .eq('id', careerSettings.id);
      
      if (error) {
        toast.error('Failed to update settings');
        console.error(error);
      } else {
        toast.success('Settings saved successfully');
        fetchSettings();
      }
    } else {
      const { error } = await supabase
        .from('career_settings')
        .insert({
          apply_button_type: settingsFormData.apply_button_type,
          phone_number: settingsFormData.phone_number || null,
          email: settingsFormData.email || null,
          apply_button_text_en: settingsFormData.apply_button_text_en || 'Apply Now',
          apply_button_text_ar: settingsFormData.apply_button_text_ar || 'قدم الآن'
        });
      
      if (error) {
        toast.error('Failed to create settings');
        console.error(error);
      } else {
        toast.success('Settings saved successfully');
        fetchSettings();
      }
    }
    
    setSettingsSaving(false);
  };

  const getPreviewUrl = () => {
    const phoneClean = settingsFormData.phone_number.replace(/\D/g, '');
    switch (settingsFormData.apply_button_type) {
      case 'call':
        return `tel:+${phoneClean}`;
      case 'whatsapp':
        return `https://wa.me/${phoneClean}`;
      case 'email':
        return `mailto:${settingsFormData.email}`;
      default:
        return '#';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Jobs & Career</h1>
        <p className="text-muted-foreground">Manage job listings and career page settings</p>
      </div>

      <Tabs defaultValue="jobs" className="w-full">
        <TabsList>
          <TabsTrigger value="jobs" className="gap-2">
            <Briefcase className="h-4 w-4" />
            Job Listings
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-2">
            <Settings className="h-4 w-4" />
            Apply Button Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="mt-6">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">Manage job listings that appear on the Career page</p>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openNewDialog}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Job
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingJob ? 'Edit Job' : 'Add New Job'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title_en">Title (English) *</Label>
                      <Input
                        id="title_en"
                        value={formData.title_en}
                        onChange={(e) => setFormData(prev => ({ ...prev, title_en: e.target.value }))}
                        placeholder="e.g. Lab Technician"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="title_ar">Title (Arabic)</Label>
                      <Input
                        id="title_ar"
                        value={formData.title_ar}
                        onChange={(e) => setFormData(prev => ({ ...prev, title_ar: e.target.value }))}
                        placeholder="e.g. فني مختبر"
                        dir="rtl"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="requirements_en">Requirements (English)</Label>
                    <Textarea
                      id="requirements_en"
                      value={formData.requirements_en}
                      onChange={(e) => setFormData(prev => ({ ...prev, requirements_en: e.target.value }))}
                      placeholder="Enter job requirements (one per line)&#10;• Bachelor's degree in Chemistry&#10;• 2+ years of experience"
                      rows={5}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="requirements_ar">Requirements (Arabic)</Label>
                    <Textarea
                      id="requirements_ar"
                      value={formData.requirements_ar}
                      onChange={(e) => setFormData(prev => ({ ...prev, requirements_ar: e.target.value }))}
                      placeholder="أدخل متطلبات الوظيفة"
                      rows={5}
                      dir="rtl"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Switch
                      id="is_active"
                      checked={formData.is_active}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                    />
                    <Label htmlFor="is_active">Active</Label>
                  </div>
                  
                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                      {editingJob ? 'Update' : 'Create'}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : jobs.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">No jobs added yet</p>
                <Button onClick={openNewDialog}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Job
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => (
                <Card key={job.id} className={!job.is_active ? 'opacity-60' : ''}>
                  <CardContent className="flex items-center gap-4 py-4">
                    <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-foreground">{job.title_en}</h3>
                        {job.title_ar && (
                          <span className="text-muted-foreground">/ {job.title_ar}</span>
                        )}
                      </div>
                      {job.requirements_en && (
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                          {job.requirements_en.slice(0, 100)}...
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={job.is_active}
                        onCheckedChange={() => toggleActive(job)}
                      />
                      <Button variant="ghost" size="icon" onClick={() => openEditDialog(job)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(job.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          {settingsLoading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle>Apply Button Configuration</CardTitle>
                <CardDescription>Choose how applicants can reach you when they click the Apply button</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Button Action Type</Label>
                  <RadioGroup
                    value={settingsFormData.apply_button_type}
                    onValueChange={(value) => setSettingsFormData(prev => ({ ...prev, apply_button_type: value }))}
                    className="grid grid-cols-3 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="call" id="call" className="peer sr-only" />
                      <Label
                        htmlFor="call"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <Phone className="mb-3 h-6 w-6" />
                        Phone Call
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="whatsapp" id="whatsapp" className="peer sr-only" />
                      <Label
                        htmlFor="whatsapp"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <MessageCircle className="mb-3 h-6 w-6" />
                        WhatsApp
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="email" id="email" className="peer sr-only" />
                      <Label
                        htmlFor="email"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                      >
                        <Mail className="mb-3 h-6 w-6" />
                        Email
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {(settingsFormData.apply_button_type === 'call' || settingsFormData.apply_button_type === 'whatsapp') && (
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number (with country code)</Label>
                    <Input
                      id="phone"
                      value={settingsFormData.phone_number}
                      onChange={(e) => setSettingsFormData(prev => ({ ...prev, phone_number: e.target.value }))}
                      placeholder="e.g. +96512345678"
                    />
                    <p className="text-xs text-muted-foreground">Include country code (e.g. +965 for Kuwait)</p>
                  </div>
                )}

                {settingsFormData.apply_button_type === 'email' && (
                  <div className="space-y-2">
                    <Label htmlFor="email_address">Email Address</Label>
                    <Input
                      id="email_address"
                      type="email"
                      value={settingsFormData.email}
                      onChange={(e) => setSettingsFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. hr@company.com"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="button_text_en">Button Text (English)</Label>
                    <Input
                      id="button_text_en"
                      value={settingsFormData.apply_button_text_en}
                      onChange={(e) => setSettingsFormData(prev => ({ ...prev, apply_button_text_en: e.target.value }))}
                      placeholder="Apply Now"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="button_text_ar">Button Text (Arabic)</Label>
                    <Input
                      id="button_text_ar"
                      value={settingsFormData.apply_button_text_ar}
                      onChange={(e) => setSettingsFormData(prev => ({ ...prev, apply_button_text_ar: e.target.value }))}
                      placeholder="قدم الآن"
                      dir="rtl"
                    />
                  </div>
                </div>

                {/* Preview */}
                <div className="pt-4 border-t">
                  <Label className="mb-3 block">Button Preview</Label>
                  <div className="flex items-center gap-4 flex-wrap">
                    <a
                      href={getPreviewUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                      onClick={(e) => e.preventDefault()}
                    >
                      {settingsFormData.apply_button_type === 'call' && <Phone className="h-4 w-4" />}
                      {settingsFormData.apply_button_type === 'whatsapp' && <MessageCircle className="h-4 w-4" />}
                      {settingsFormData.apply_button_type === 'email' && <Mail className="h-4 w-4" />}
                      {settingsFormData.apply_button_text_en}
                    </a>
                    <span className="text-sm text-muted-foreground">
                      Will open: <code className="bg-muted px-2 py-1 rounded text-xs">{getPreviewUrl()}</code>
                    </span>
                  </div>
                </div>

                <Button onClick={handleSettingsSave} disabled={settingsSaving} className="w-full">
                  {settingsSaving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                  Save Settings
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default JobsManagementPage;
