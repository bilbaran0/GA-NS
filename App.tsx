
import React, { useState, useMemo, useEffect } from 'react';
import { Tab, User, Task, Reward, FeedItem, Notification, Channel, VerificationStatus, TimeRange, Comment } from './types';
import NavBar from './NavBar';
import CameraModal from './CameraModal';
import { Star, Clock, Trash2, CheckCircle2, Heart, Plus, Share2, Users, XCircle, Camera, BarChart2, Crown, Trophy, X, MessageCircle, Send, MoreHorizontal, ImageOff, Pencil, ShoppingBag, Link as LinkIcon, Upload, Settings, Moon, Sun, Globe, Bell, Volume2, LogOut, ChevronRight, Database, ImageIcon, UserPlus, Mail, Lock, AlertCircle, RefreshCw, Eye, EyeOff, Sparkles, AlertTriangle, ArrowRight, Calendar, Search, ChevronLeft, Layout, List, Store, User as UserIcon, Check, ThumbsDown, ThumbsUp, Hash, Gift, Home } from 'lucide-react';

// Firebase Imports
import { db, auth, isConfigured as isFirebaseConfigured } from './firebase';

// --- Translation Data ---
const TRANSLATIONS = {
  TR: {
    auth: {
      welcome: "Hoş Geldin!",
      subtitle: "Evinin düzenini sağlamaya başla.",
      loginTab: "Giriş Yap",
      registerTab: "Kayıt Ol",
      emailLabel: "E-POSTA",
      passwordLabel: "ŞİFRE",
      nameLabel: "İSİM SOYİSİM",
      loginBtn: "Hadi Başlayalım",
      registerBtn: "Hesap Oluştur",
      forgotPass: "Şifremi Unuttum",
      noAccount: "Hesabın yok mu? Kayıt Ol",
      hasAccount: "Zaten hesabın var mı? Giriş Yap",
      verifyTitle: "E-posta Doğrulama",
      verifyText: "Lütfen e-posta adresine gönderilen doğrulama bağlantısına tıkla.",
      verifyBtn: "Doğruladım, Giriş Yap",
      resendBtn: "Bağlantıyı Tekrar Gönder",
      sent: "Doğrulama bağlantısı gönderildi!"
    },
    home: {
      title: 'Kanallarım',
      createChannel: 'Yeni Kanal Ekle',
      noChannels: 'Şu anda hiçbir kanalda değilsiniz, lütfen bir kanala giriş yapın.',
      joinOrcreate: 'Yeni bir ev oluştur veya kod ile katıl.',
      
      // Channel Detail
      tabs: {
        feed: 'Akış',
        tasks: 'Görevler',
        store: 'Mağaza',
        stats: 'İstatistik'
      },
      
      noActivity: 'Henüz hareket yok',
      subtitle: 'İlk görevi tamamlayıp yıldızları kap!',
      pending: 'ONAY BEKLİYOR',
      approved: 'ONAYLANDI',
      rejected: 'REDDEDİLDİ',
      proofQuestion: 'Kanıt yeterli mi?',
      claimsTask: 'Görevi yaptığını söylüyor.',
      approve: 'Onayla',
      reject: 'Reddet',
      bought: 'ödül aldı',
      boughtFromStore: 'Mağazadan Satın Alındı',
      photoless: 'Fotoğrafsız',
      comments: 'Henüz yorum yok.',
      writeComment: 'Yorum yaz...',
      memberRank: 'Üye • Sıralama',
      invite: 'Davet Kodu',
      inviteCopied: 'Davet kodu kopyalandı:',
      join: 'Katıl',
      taskDone: 'görev yaptı',
      dbError: 'Veritabanı bağlı değil!',
      weeklyLeader: 'HAFTANIN LİDERİ',
      collected: 'topladı',
      verifyStackTitle: 'Onay Bekleyenler'
    },
    tasks: {
      title: 'Görevler',
      edit: 'Düzenle',
      create: 'Yeni Görev',
      update: 'Güncelle',
      add: 'Oluştur',
      form: {
        title: 'BAŞLIK',
        desc: 'AÇIKLAMA',
        stars: 'YILDIZ',
        icon: 'İKON',
        cost: 'FİYAT',
        emoji: 'EMOJİ',
        titlePhTask: 'Örn: Çöpü At',
        titlePhReward: 'Örn: Masaj'
      }
    },
    store: {
      title: 'Mağaza',
      subtitle: 'Harcama Zamanı',
      create: 'Yeni Ödül',
    },
    profile: {
      completed: 'Tamamlanan',
      stars: 'Yıldızlar',
      stats: 'İstatistikler',
      detail: 'Detay',
      switch: 'Değiştir',
      demo: 'Demo',
      newMember: 'Yeni Üye'
    },
    notifications: {
      title: 'Bildirimler',
      noNotifs: 'Henüz bildirim yok',
      liked: 'gönderini beğendi.',
      commented: 'gönderine yorum yaptı.',
      approved: 'görevini onayladı.'
    },
    channel: {
      createTitle: 'Kanal İşlemleri',
      tabCreate: 'Yeni Oluştur',
      tabJoin: 'Kod ile Katıl',
      nameLabel: 'EVİN ADI',
      iconLabel: 'BİR İKON SEÇ',
      codeLabel: 'DAVET KODU',
      codePlaceholder: 'Örn: A3F9X2',
      createBtn: 'Oluştur',
      joinTitle: 'Eve Katıl',
      joinDesc: 'Bu eve katılmak üzeresin.',
      yourName: 'İSMİN',
      joinBtn: 'Katıl'
    },
    stats: {
      title: 'İstatistikler',
      week: 'Hafta',
      month: 'Ay',
      year: 'Yıl',
      legendStars: 'YILDIZ',
      noData: 'Henüz veri yok'
    },
    settings: {
      title: 'Ayarlar',
      appearance: 'Görünüm',
      darkMode: 'Gece Modu',
      general: 'Genel',
      language: 'Dil',
      notifications: 'Bildirimler',
      sounds: 'Sesler',
      account: 'Hesap',
      logout: 'Çıkış Yap',
      version: 'Gains v1.0',
      channelMgmt: 'Ev Yönetimi',
      deleteChannel: 'Evi Sil',
      deleteConfirm: 'Bu evi ve tüm içeriğini silmek istediğine emin misin? Bu işlem geri alınamaz.',
      deleteBtn: 'Evet, Sil'
    },
    camera: {
      title: 'Kanıtla!',
      desc: 'Çek veya Yükle',
      btnCamera: 'Kamera',
      btnGallery: 'Galeri',
      btnSkip: 'Fotoğrafsız'
    }
  },
  EN: {
     auth: {
      welcome: "Welcome!",
      subtitle: "Let's organize your home.",
      loginTab: "Log In",
      registerTab: "Sign Up",
      emailLabel: "EMAIL",
      passwordLabel: "PASSWORD",
      nameLabel: "FULL NAME",
      loginBtn: "Let's Go",
      registerBtn: "Create Account",
      forgotPass: "Forgot Password",
      noAccount: "No account? Sign Up",
      hasAccount: "Have account? Log In",
      verifyTitle: "Verify Email",
      verifyText: "Check your email for the verification link.",
      verifyBtn: "I Verified, Log In",
      resendBtn: "Resend Link",
      sent: "Link sent!"
    },
    home: {
      title: 'My Channels',
      createChannel: 'Add New Channel',
      noChannels: 'You are not in any channel yet, please join one.',
      joinOrcreate: 'Create a new home or join via code.',
       // Channel Detail
      tabs: {
        feed: 'Feed',
        tasks: 'Tasks',
        store: 'Store',
        stats: 'Stats'
      },
      noActivity: 'No activity yet',
      subtitle: 'Complete tasks to earn stars!',
      pending: 'PENDING',
      approved: 'APPROVED',
      rejected: 'REJECTED',
      proofQuestion: 'Is this valid?',
      claimsTask: 'claims this task.',
      approve: 'Approve',
      reject: 'Reject',
      bought: 'bought reward',
      boughtFromStore: 'Store Purchase',
      photoless: 'No Photo',
      comments: 'No comments.',
      writeComment: 'Comment...',
      memberRank: 'Members',
      invite: 'Invite Code',
      inviteCopied: 'Invite code copied:',
      join: 'Join',
      taskDone: 'completed task',
      dbError: 'Database Error!',
      weeklyLeader: 'WEEKLY LEADER',
      collected: 'collected',
      verifyStackTitle: 'Pending Approval'
    },
    tasks: {
      title: 'Tasks',
      edit: 'Edit',
      create: 'New Task',
      update: 'Update',
      add: 'Create',
      form: {
        title: 'TITLE',
        desc: 'DESCRIPTION',
        stars: 'STARS',
        icon: 'ICON',
        cost: 'COST',
        emoji: 'EMOJI',
        titlePhTask: 'Ex: Trash',
        titlePhReward: 'Ex: Massage'
      }
    },
    store: {
      title: 'Store',
      subtitle: 'Spend Stars',
      create: 'New Reward',
    },
    profile: {
      completed: 'Completed',
      stars: 'Stars',
      stats: 'Statistics',
      detail: 'Detail',
      switch: 'Switch',
      demo: 'Demo',
      newMember: 'New Member'
    },
    notifications: {
      title: 'Notifications',
      noNotifs: 'No notifications yet',
      liked: 'liked your post.',
      commented: 'commented on your post.',
      approved: 'approved your task.'
    },
    channel: {
      createTitle: 'Manage Channels',
      tabCreate: 'Create New',
      tabJoin: 'Join by Code',
      nameLabel: 'HOME NAME',
      iconLabel: 'PICK ICON',
      codeLabel: 'INVITE CODE',
      codePlaceholder: 'Ex: A3F9X2',
      createBtn: 'Create',
      joinTitle: 'Join Home',
      joinDesc: 'Joining this home.',
      yourName: 'YOUR NAME',
      joinBtn: 'Join'
    },
    stats: {
      title: 'Statistics',
      week: 'Week',
      month: 'Month',
      year: 'Year',
      legendStars: 'STARS',
      noData: 'No data'
    },
    settings: {
      title: 'Settings',
      appearance: 'Appearance',
      darkMode: 'Dark Mode',
      general: 'General',
      language: 'Language',
      notifications: 'Notifications',
      sounds: 'Sounds',
      account: 'Account',
      logout: 'Log Out',
      version: 'Gains v1.0',
      channelMgmt: 'Home Management',
      deleteChannel: 'Delete Home',
      deleteConfirm: 'Delete this home and all data? Irreversible.',
      deleteBtn: 'Yes, Delete'
    },
    camera: {
      title: 'Prove it!',
      desc: 'Snap or upload.',
      btnCamera: 'Camera',
      btnGallery: 'Gallery',
      btnSkip: 'Skip Photo'
    }
  }
};

const CHANNEL_ICONS = ['🏠', '❤️', '🍺', '🎮', '🏖️', '🏢', '🎓', '🐈', '🍕', '🚀', '💪', '🍿'];
const ONBOARDING_SLIDES = [
    {
        id: 1,
        title: "Evini Oluştur",
        desc: "İster ev arkadaşlarınla, ister sevgilinle. Kendi alanını yarat.",
        icon: <Home size={64} className="text-black" />,
        bg: "bg-brand-primary"
    },
    {
        id: 2,
        title: "Görevleri Yap",
        desc: "Bulaşık, çöp, temizlik... Yaptığın işi kanıtla, puanları topla.",
        icon: <Camera size={64} className="text-black" />,
        bg: "bg-brand-pink"
    },
    {
        id: 3,
        title: "Ödülleri Kap",
        desc: "Biriktirdiğin yıldızlarla masaj, film gecesi veya yemek kazan.",
        icon: <Gift size={64} className="text-black" />,
        bg: "bg-brand-accent"
    }
];

const getDefaultContent = (icon: string) => {
    if (['❤️', '🐈', '🏖️'].includes(icon)) {
        return {
            tasks: [
                { title: 'Kahvaltı Hazırla', desc: 'Güzel bir kahvaltı ile güne başla.', stars: 50, icon: '🍳' },
                { title: 'Masaj Yap', desc: '15 dakikalık rahatlatıcı masaj.', stars: 100, icon: '💆' },
                { title: 'Çöpü At', desc: 'Evdeki tüm çöpleri topla.', stars: 30, icon: '🗑️' },
                { title: 'Yatağı Topla', desc: 'Otel düzeninde olsun.', stars: 20, icon: '🛏️' }
            ],
            rewards: [
                { title: 'Film Seçimi', desc: 'Bu akşam filmi sen seç.', cost: 150, emoji: '🎬' },
                { title: 'Bulaşık Pas', desc: 'Sıranı bir kerelik sav.', cost: 300, emoji: '🛑' },
                { title: 'Özel Yemek', desc: 'İstediğin yemeği yaptır.', cost: 500, emoji: '🍝' },
                { title: 'Ayak Masajı', desc: '10 dakika ayak masajı.', cost: 200, emoji: '🦶' }
            ]
        };
    }
     else {
        return {
            tasks: [
                { title: 'Evi Süpür', desc: 'Tüm odaları süpür.', stars: 60, icon: '🧹' },
                { title: 'Bulaşıkları Yerleştir', desc: 'Makineyi boşalt/doldur.', stars: 40, icon: '🍽️' },
                { title: 'Banyoyu Temizle', desc: 'Lavabo ve ayna dahil.', stars: 80, icon: '🧼' },
                { title: 'Fatura Öde', desc: 'Gecikmeden hallet.', stars: 50, icon: '📄' }
            ],
            rewards: [
                { title: 'Yemek Ismarla', desc: 'Dışarıdan yemek.', cost: 600, emoji: '🍔' },
                { title: 'Kahve Yap', desc: 'Bir kahve yap getir.', cost: 100, emoji: '☕' },
                { title: 'Bulaşık Pas', desc: 'Bugün bulaşık yok.', cost: 300, emoji: '🛑' },
                { title: 'Kumanda Hakkı', desc: 'TV kontrolü sende.', cost: 150, emoji: '📺' }
            ]
        };
    }
};

const getTitleForTask = (taskTitle: string): string => {
  if (!taskTitle) return 'Üye';
  if (taskTitle.includes('Bulaşık')) return 'Bulaşıkların Efendisi';
  if (taskTitle.includes('Çöp')) return 'Çöpçüler Kralı';
  if (taskTitle.includes('Yatak')) return 'Uyku Gurmesi';
  if (taskTitle.includes('Alkol') || taskTitle.includes('Bira')) return 'Sünger Bob';
  if (taskTitle.includes('Manita') || taskTitle.includes('Kanat')) return 'Aşk Doktoru';
  if (taskTitle.includes('Süpür')) return 'Temizlik Robotu';
  if (taskTitle.includes('Masaj') || taskTitle.includes('Film')) return 'Keyif Pezevengi';
  return 'Ev Kahramanı';
};

const generateInviteCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [channelSubTab, setChannelSubTab] = useState<'FEED' | 'TASKS' | 'STORE' | 'STATS'>('FEED');
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  
  // State
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [currentChannel, setCurrentChannel] = useState<Channel | null>(null);
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  
  // Settings State
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'TR' | 'EN'>('TR');
  const [isOnline, setIsOnline] = useState(false);
  
  // UI State
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null); 
  const [showCreateModal, setShowCreateModal] = useState<'TASK' | 'REWARD' | 'CHANNEL' | null>(null);
  const [channelMode, setChannelMode] = useState<'CREATE' | 'JOIN'>('CREATE');
  const [joinCode, setJoinCode] = useState('');
  
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [statsTimeRange, setStatsTimeRange] = useState<TimeRange>('WEEK');
  const [showWelcomeAnimation, setShowWelcomeAnimation] = useState(false);
  
  const [newChannelIcon, setNewChannelIcon] = useState(CHANNEL_ICONS[0]);
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  
  const [showMembersModal, setShowMembersModal] = useState(false);
  
  // AUTH STATE
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authAvatarPreview, setAuthAvatarPreview] = useState<string | null>(null);
  
  // ONBOARDING STATE
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const t = TRANSLATIONS[language];

  // Image Resize
  const resizeImage = (fileOrBlob: File | Blob | string, maxWidth = 800): Promise<string> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxWidth) {
                    height *= maxWidth / width;
                    width = maxWidth;
                }
            } else {
                if (height > maxWidth) {
                    width *= maxWidth / height;
                    height = maxWidth;
                }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx?.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', 0.7));
        };
        img.onerror = reject;
        if (typeof fileOrBlob === 'string') img.src = fileOrBlob;
        else {
            const reader = new FileReader();
            reader.onload = (e) => { img.src = e.target?.result as string; };
            reader.readAsDataURL(fileOrBlob);
        }
    });
  };

  // INITIALIZATION
  useEffect(() => {
    const init = async () => {
      if (isFirebaseConfigured && db && auth) {
        setIsOnline(true);
        auth.onAuthStateChanged(async (firebaseUser) => {
            if (firebaseUser) {
                setShowOnboarding(false); // Hide onboarding if logged in
                if (firebaseUser.emailVerified) {
                    const doc = await db.collection('profiles').doc(firebaseUser.uid).get();
                    if (doc.exists) {
                        const userData = { id: doc.id, ...doc.data() } as User;
                        setCurrentUser(userData);
                    } else setCurrentUser(null);
                } else {
                    setIsEmailSent(true);
                    setCurrentUser(null);
                }
            } else setCurrentUser(null);
            setIsAuthChecking(false);
        });

        try {
            db.collection('profiles').onSnapshot((snapshot: any) => setUsers(snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as User))));
            db.collection('channels').onSnapshot((snapshot: any) => setChannels(snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Channel))));
            db.collection('tasks').onSnapshot((snapshot: any) => setTasks(snapshot.docs.map((d: any) => ({ id: d.id, ...d.data() } as Task))));
            db.collection('rewards').onSnapshot((snapshot: any) => setRewards(snapshot.docs.map((d: any) => ({ id: d.id, ...d.data() } as Reward))));
            db.collection('feed_items').orderBy('timestamp', 'desc').onSnapshot((snapshot: any) => setFeedItems(snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as FeedItem))));
        } catch (e) { console.error("Firebase Data load error:", e); setIsAuthChecking(false); }
      } else setIsAuthChecking(false);
    };
    init();
  }, []);

  // Dark Mode
  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  // Helpers
  const addNotification = (message: string, type: 'success' | 'info' | 'error') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => { setNotifications(prev => prev.filter(n => n.id !== id)); }, 5000);
  };

  const inviteLink = () => {
    if(!currentChannel) return;
    const code = currentChannel.inviteCode || currentChannel.id.substring(0, 6).toUpperCase();
    navigator.clipboard.writeText(code);
    addNotification(`${t.home.inviteCopied} ${code}`, 'success');
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if(!currentUser) return;
    const file = e.target.files?.[0];
    if (file) {
      try {
        addNotification("Yükleniyor...", "info");
        const newAvatar = await resizeImage(file, 300);
        setCurrentUser(prev => prev ? ({ ...prev, avatar: newAvatar }) : null);
        if (isOnline && db) await db.collection('profiles').doc(currentUser.id).update({ avatar: newAvatar });
        addNotification('Profil resmi güncellendi', 'success');
      } catch (error) { addNotification("Hata oluştu", "error"); }
    }
  };

  const handleLogout = async () => {
      await auth.signOut();
      setCurrentUser(null);
      setCurrentChannel(null);
      setAuthAvatarPreview(null);
      setShowOnboarding(true); // Show onboarding again on logout
      setOnboardingStep(0);
  };

  const handleDeleteChannel = async () => {
      if (!currentChannel || !db || !currentUser) return;
      if (!confirm(t.settings.deleteConfirm)) return;
      try {
          await db.collection('channels').doc(currentChannel.id).delete();
          channelTasks.forEach(task => db.collection('tasks').doc(task.id).delete());
          channelRewards.forEach(reward => db.collection('rewards').doc(reward.id).delete());
          channelFeed.forEach(item => db.collection('feed_items').doc(item.id).delete());
          setCurrentChannel(null);
          setShowSettingsModal(false);
      } catch (err) { console.error(err); addNotification('Hata', 'error'); }
  };

  // Computed
  const channelTasks = useMemo(() => currentChannel ? tasks.filter(t => t.channelId === currentChannel.id) : [], [tasks, currentChannel]);
  const channelRewards = useMemo(() => currentChannel ? rewards.filter(r => r.channelId === currentChannel.id) : [], [rewards, currentChannel]);
  const channelFeed = useMemo(() => currentChannel ? feedItems.filter(item => item.channelId === currentChannel.id) : [], [feedItems, currentChannel]);
  
  const pendingVerifications = useMemo(() => {
    if (!currentChannel || !currentUser) return [];
    return channelFeed.filter(item => item.status === VerificationStatus.PENDING && item.userId !== currentUser.id && item.type === 'TASK');
  }, [channelFeed, currentUser, currentChannel]);

  const memberStats = useMemo(() => {
    if (!currentChannel) return [];
    return currentChannel.members.map(memberId => {
      const user = users.find(u => u.id === memberId);
      const userTasks = feedItems.filter(i => i.userId === memberId && i.channelId === currentChannel.id && i.status === VerificationStatus.APPROVED && i.type !== 'REWARD');
      const taskCounts: {[key: string]: number} = {};
      userTasks.forEach(item => { taskCounts[item.taskTitle] = (taskCounts[item.taskTitle] || 0) + 1; });
      let topTaskTitle = ''; let maxCount = 0;
      Object.entries(taskCounts).forEach(([title, count]) => { if (count > maxCount) { maxCount = count; topTaskTitle = title; } });
      const nickname = topTaskTitle ? getTitleForTask(topTaskTitle) : (language === 'TR' ? 'Çaylak' : 'Rookie');
      const totalStars = userTasks.reduce((acc, curr) => { const t = tasks.find(task => task.id === curr.taskId); return acc + (t?.stars || 0); }, 0);
      return { user, nickname, taskCount: userTasks.length, totalStars };
    }).sort((a, b) => b.totalStars - a.totalStars);
  }, [currentChannel, feedItems, users, tasks, language]);

  // Actions
  const handleTaskClick = (task: Task) => { setSelectedTask(task); setIsCameraOpen(true); };
  const handleEditTask = (e: React.MouseEvent, task: Task) => { e.stopPropagation(); setEditingTask(task); setShowCreateModal('TASK'); };
  const handleTaskSubmit = async (imageSrc: string) => {
    setIsCameraOpen(false);
    if (!selectedTask || !currentUser || !currentChannel) return;
    let processedImage = imageSrc;
    if (imageSrc && imageSrc.length > 500000) {
       try { processedImage = await resizeImage(imageSrc, 800); } catch (err) { console.warn("Resize error", err); }
    }
    const newItem: FeedItem = { id: Date.now().toString(), taskId: selectedTask.id, channelId: currentChannel.id, userId: currentUser.id, taskTitle: selectedTask.title, imageUrl: processedImage, type: 'TASK', timestamp: Date.now(), status: VerificationStatus.PENDING, likes: [], comments: [] };
    if (isOnline && db) await db.collection('feed_items').doc(newItem.id).set(newItem);
    setSelectedTask(null);
    setChannelSubTab('FEED');
    addNotification('Görev gönderildi!', 'success');
  };
  const handleBuyReward = async (reward: Reward) => {
    if (!currentUser || !currentChannel) return;
    if (currentUser.stars >= reward.cost) {
      const newStars = currentUser.stars - reward.cost;
      setCurrentUser(prev => prev ? ({ ...prev, stars: newStars }) : null);
      if (isOnline && db) await db.collection('profiles').doc(currentUser.id).update({ stars: newStars });
      const newItem: FeedItem = { id: Date.now().toString(), taskId: reward.id, channelId: currentChannel.id, userId: currentUser.id, taskTitle: reward.title, emoji: reward.emoji, type: 'REWARD', timestamp: Date.now(), status: VerificationStatus.APPROVED, likes: [], comments: [] };
      if (isOnline && db) await db.collection('feed_items').doc(newItem.id).set(newItem);
      addNotification('Satın alındı!', 'success');
      setChannelSubTab('FEED');
    } else addNotification('Yetersiz yıldız', 'error');
  };
  const handleVerifyTask = async (item: FeedItem, isApproved: boolean) => {
    if (isApproved) {
      const task = tasks.find(t => t.id === item.taskId);
      const starsToAdd = task ? task.stars : 0;
      const taskOwner = users.find(u => u.id === item.userId);
      if (taskOwner && isOnline && db) await db.collection('profiles').doc(item.userId).update({ stars: taskOwner.stars + starsToAdd });
      if (isOnline && db) await db.collection('feed_items').doc(item.id).update({ status: VerificationStatus.APPROVED });
      addNotification('Onaylandı!', 'success');
    } else {
      if (isOnline && db) await db.collection('feed_items').doc(item.id).update({ status: VerificationStatus.REJECTED });
      addNotification('Reddedildi.', 'error');
    }
  };

  const handleJoinByCode = async (code: string) => {
      if (!currentUser || !db) return;
      if (!code || code.length < 3) {
          addNotification('Geçerli bir kod girin', 'error');
          return;
      }
      try {
          // Find channel with this invite code
          const snapshot = await db.collection('channels').where('inviteCode', '==', code.toUpperCase().trim()).get();
          
          if (snapshot.empty) {
              addNotification('Kanal bulunamadı', 'error');
              return;
          }

          const channelDoc = snapshot.docs[0];
          const channelData = { id: channelDoc.id, ...channelDoc.data() } as Channel;

          // Add user if not already member
          if (!channelData.members.includes(currentUser.id)) {
              const updatedMembers = [...channelData.members, currentUser.id];
              await db.collection('channels').doc(channelData.id).update({ members: updatedMembers });
              addNotification('Kanala katıldınız!', 'success');
          } else {
              addNotification('Zaten üyesiniz!', 'info');
          }
          
          setCurrentChannel(channelData);
          setChannelSubTab('FEED');
          setShowCreateModal(null);
          setJoinCode('');
      } catch (e) {
          console.error(e);
          addNotification('Hata oluştu', 'error');
      }
  };

  const handleCreateOrEdit = async (formData: FormData) => {
    if (!currentUser) return;
    const title = formData.get('title') as string;
    const desc = formData.get('desc') as string;
    const value = Number(formData.get('value'));
    const icon = formData.get('icon') as string;
    
    try {
        if (showCreateModal === 'TASK') {
            if (!currentChannel) return;
            if (editingTask) {
                const updatedTask = { ...editingTask, title, description: desc, stars: value, icon: icon || editingTask.icon };
                if (isOnline && db) await db.collection('tasks').doc(editingTask.id).update(updatedTask);
            } else {
                const newTask: Task = { id: Date.now().toString(), title, description: desc, stars: value, icon: icon || '✨', channelType: currentChannel.type, channelId: currentChannel.id };
                if (isOnline && db) await db.collection('tasks').doc(newTask.id).set(newTask);
            }
        } else if (showCreateModal === 'REWARD') {
            if (!currentChannel) return;
            const newReward: Reward = { id: Date.now().toString(), title, description: desc, cost: value, emoji: icon || '🎁', channelType: currentChannel.type, channelId: currentChannel.id };
            if (isOnline && db) await db.collection('rewards').doc(newReward.id).set(newReward);
        } else if (showCreateModal === 'CHANNEL') {
            const name = formData.get('name') as string;
            const newCode = generateInviteCode();
            const newChannel: Channel = { id: Date.now().toString(), name, icon: newChannelIcon, type: 'HOUSEHOLD', inviteCode: newCode, members: [currentUser.id] };
            if (isOnline && db) {
                await db.collection('channels').doc(newChannel.id).set(newChannel);
                const defaults = getDefaultContent(newChannelIcon);
                const batch = db.batch();
                defaults.tasks.forEach((dt) => { const tid = db.collection('tasks').doc().id; batch.set(db.collection('tasks').doc(tid), { id: tid, title: dt.title, description: dt.desc, stars: dt.stars, icon: dt.icon, channelType: newChannel.type, channelId: newChannel.id }); });
                defaults.rewards.forEach((dr) => { const rid = db.collection('rewards').doc().id; batch.set(db.collection('rewards').doc(rid), { id: rid, title: dr.title, description: dr.desc, cost: dr.cost, emoji: dr.emoji, channelType: newChannel.type, channelId: newChannel.id }); });
                await batch.commit();
            }
            setCurrentChannel(newChannel);
            setChannelSubTab('FEED');
            addNotification(`Ev oluşturuldu! Kod: ${newCode}`, 'success');
        }
    } catch(err) {
        addNotification('Bir hata oluştu', 'error');
        console.error(err);
    }
    setShowCreateModal(null); setEditingTask(null);
  };
  const handleAuth = async (e: React.FormEvent) => {
      e.preventDefault();
      setAuthLoading(true);
      try {
          if (authMode === 'REGISTER') {
              const userCredential = await auth.createUserWithEmailAndPassword(email, password);
              const user = userCredential.user;
              if (user) {
                await user.sendEmailVerification();
                let avatarUrl = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                if (authAvatarPreview) avatarUrl = authAvatarPreview;
                if (db) await db.collection('profiles').doc(user.uid).set({ id: user.uid, name: fullName, avatar: avatarUrl, stars: 0 });
                setIsEmailSent(true);
              }
          } else {
              const userCredential = await auth.signInWithEmailAndPassword(email, password);
              if (!userCredential.user?.emailVerified) { setIsEmailSent(true); } 
              else { setShowWelcomeAnimation(true); setTimeout(() => { setShowWelcomeAnimation(false); }, 2500); }
          }
      } catch (error: any) { addNotification(error.message, 'error'); } finally { setAuthLoading(false); }
  };
  const handlePostComment = async (itemId: string) => {
    if (!commentText.trim() || !currentUser || !db) return;
    const item = feedItems.find(i => i.id === itemId);
    if (item) await db.collection('feed_items').doc(itemId).update({ comments: [...item.comments, { id: Date.now().toString(), userId: currentUser.id, text: commentText, timestamp: Date.now() }] });
    setCommentText('');
  };
  const handleToggleLike = async (itemId: string) => {
    if (!currentUser || !db) return;
    const item = feedItems.find(i => i.id === itemId);
    if (!item) return;
    const newLikes = item.likes.includes(currentUser.id) ? item.likes.filter(id => id !== currentUser.id) : [...item.likes, currentUser.id];
    await db.collection('feed_items').doc(itemId).update({ likes: newLikes });
  };

  // --- SUB-RENDERERS ---

  const renderWelcomeAnimation = () => {
      if (!currentUser) return null;
      return (
          <div className="fixed inset-0 z-[100] bg-brand-bg flex flex-col items-center justify-center text-brand-secondary animate-in fade-in duration-300">
              <div className="scale-0 animate-[scale-in_0.5s_ease-out_forwards] flex flex-col items-center z-10">
                  <div className="relative mb-6 transform -rotate-6">
                     <img src={currentUser.avatar} className="w-40 h-40 rounded-full border-4 border-white shadow-float object-cover bg-white" />
                  </div>
                  <h1 className="text-4xl font-black mb-2 text-center tracking-tight">
                      {t.auth.welcome}
                  </h1>
                  <p className="text-xl font-bold tracking-tight">
                      {currentUser.name}
                  </p>
              </div>
          </div>
      );
  };

  const renderOnboarding = () => {
      return (
          <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-between p-6">
              <div className="w-full pt-10">
                  <h1 className="text-4xl font-black text-black text-center mb-10">Gains</h1>
              </div>
              
              <div className="flex-1 flex items-center justify-center w-full max-w-sm">
                  <div className="bg-white p-8 rounded-[3rem] shadow-float w-full text-center aspect-[4/5] flex flex-col items-center justify-center relative overflow-hidden">
                       <div className={`w-32 h-32 rounded-full ${ONBOARDING_SLIDES[onboardingStep].bg} flex items-center justify-center mb-8 shadow-sm`}>
                           {ONBOARDING_SLIDES[onboardingStep].icon}
                       </div>
                       <h2 className="text-2xl font-black text-black mb-4 animate-in slide-in-from-bottom-2 fade-in duration-500 key={onboardingStep}">
                           {ONBOARDING_SLIDES[onboardingStep].title}
                       </h2>
                       <p className="text-gray-500 font-bold px-4 animate-in slide-in-from-bottom-2 fade-in duration-500 delay-100 key={onboardingStep + 'desc'}">
                           {ONBOARDING_SLIDES[onboardingStep].desc}
                       </p>
                  </div>
              </div>

              <div className="w-full max-w-sm pb-10">
                  <div className="flex justify-center gap-2 mb-8">
                      {ONBOARDING_SLIDES.map((_, idx) => (
                          <div key={idx} className={`w-3 h-3 rounded-full transition-all duration-300 ${onboardingStep === idx ? 'bg-black w-8' : 'bg-gray-300'}`} />
                      ))}
                  </div>
                  <button 
                    onClick={() => {
                        if (onboardingStep < ONBOARDING_SLIDES.length - 1) {
                            setOnboardingStep(prev => prev + 1);
                        } else {
                            setShowOnboarding(false);
                        }
                    }}
                    className="w-full bg-black text-white py-5 rounded-3xl font-black text-xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                      {onboardingStep < ONBOARDING_SLIDES.length - 1 ? 'İlerle' : t.auth.loginBtn}
                  </button>
              </div>
          </div>
      )
  };
  
  // Neo-Brutalist Verification Card Stack
  const renderVerificationStack = () => {
    if (pendingVerifications.length === 0) return null;
    const item = pendingVerifications[0];
    const owner = users.find(u => u.id === item.userId);
    const task = tasks.find(t => t.id === item.taskId);
    if (!owner || !task) return null;

    return (
        <div className="px-6 py-6 animate-in zoom-in duration-300">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"/>
                {t.home.verifyStackTitle}
            </h2>
            <div className="bg-white rounded-[2rem] shadow-float overflow-hidden relative">
                {/* Header */}
                <div className="bg-brand-accent p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                         <img src={owner.avatar} className="w-10 h-10 rounded-full border border-white object-cover bg-white" />
                         <div>
                             <p className="font-bold text-sm leading-tight text-black">{owner.name} {item.taskTitle}</p>
                         </div>
                    </div>
                    <div className="flex items-center gap-1 bg-white/20 text-black px-3 py-1 rounded-full font-bold text-xs backdrop-blur-sm">
                        <span>{task.stars}</span>
                        <Star size={12} fill="black" />
                    </div>
                </div>
                {/* Image Body */}
                <div className="aspect-[4/5] bg-gray-50 relative">
                     {item.imageUrl ? (
                        <img src={item.imageUrl} className="w-full h-full object-cover" />
                     ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center">
                            <div className="text-6xl mb-4">{task.icon}</div>
                            <p className="font-bold text-gray-400 uppercase tracking-widest">{t.home.photoless}</p>
                        </div>
                     )}
                </div>
                {/* Footer Controls */}
                <div className="p-4 bg-white flex items-center justify-center gap-6 relative pt-8">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-md font-bold text-xs text-gray-500">
                        {t.home.proofQuestion}
                    </div>
                    <button onClick={() => handleVerifyTask(item, false)} className="w-16 h-16 rounded-full bg-white shadow-float flex items-center justify-center hover:bg-red-50 transition-colors active:scale-95">
                        <X size={32} className="text-red-500" strokeWidth={3} />
                    </button>
                    <button onClick={() => handleVerifyTask(item, true)} className="w-16 h-16 rounded-full bg-brand-accent shadow-float flex items-center justify-center hover:bg-green-300 transition-colors active:scale-95">
                        <Check size={32} className="text-black" strokeWidth={3} />
                    </button>
                </div>
            </div>
            <div className="text-center mt-4 text-xs font-bold text-gray-400">
                {pendingVerifications.length > 1 ? `+${pendingVerifications.length - 1} more pending` : 'All caught up after this!'}
            </div>
        </div>
    );
  };

  const renderFeed = () => (
    <div className="px-4 pb-32 pt-4">
        {pendingVerifications.length > 0 ? renderVerificationStack() : (
            <>
                {channelFeed.length === 0 ? (
                    <div className="text-center py-20 flex flex-col items-center">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-medium mb-4">
                        <Camera size={32} className="text-gray-400" />
                        </div>
                        <p className="font-bold text-lg text-gray-900">{t.home.noActivity}</p>
                        <p className="text-sm font-medium text-gray-500 mt-1">{t.home.subtitle}</p>
                    </div>
                ) : (
                channelFeed.filter(item => item.status !== VerificationStatus.PENDING).map((item, index) => {
                    const owner = users.find(u => u.id === item.userId);
                    if (!owner) return null;
                    const isReward = item.type === 'REWARD';
                    const hasLiked = item.likes.includes(currentUser?.id || '');
                    
                    return (
                    <div key={item.id} className="bg-white rounded-[2rem] overflow-hidden shadow-card mb-4">
                        <div className="p-4 flex items-center justify-between border-b border-gray-100">
                            <div className="flex items-center gap-3">
                                <img src={owner.avatar} className="w-10 h-10 rounded-full border border-gray-100 object-cover" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className="font-bold text-sm text-gray-900">{owner.name}</p>
                                    </div>
                                    <p className="text-[10px] text-gray-500 font-bold mt-0.5 uppercase tracking-wide">{isReward ? t.home.bought : t.home.taskDone}</p>
                                </div>
                            </div>
                            {isReward ? <ShoppingBag size={20} className="text-brand-pink" /> : <div className="text-[10px] font-bold text-gray-400">{new Date(item.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>}
                        </div>
                        {isReward ? (
                            <div className="px-6 py-10 flex flex-col items-center text-center bg-brand-bg/50">
                                <div className="text-7xl mb-4 drop-shadow-sm">{item.emoji}</div>
                                <h3 className="font-black text-xl text-gray-900 mb-1">{item.taskTitle}</h3>
                                <p className="text-[10px] font-bold text-white bg-brand-pink px-3 py-1 rounded-full">{t.home.boughtFromStore}</p>
                            </div>
                        ) : (
                            <div className="relative aspect-[4/5] bg-gray-50">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} className={`w-full h-full object-cover ${item.status === VerificationStatus.REJECTED ? 'grayscale opacity-50' : ''}`} />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center bg-white">
                                        <div className="text-6xl mb-4">
                                            {tasks.find(t => t.id === item.taskId)?.icon || '⚡️'}
                                        </div>
                                        <p className="text-gray-900 font-black text-lg px-8 text-center">{item.taskTitle}</p>
                                    </div>
                                )}
                                <div className="absolute top-3 right-3">
                                    <div className={`px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm ${item.status === VerificationStatus.APPROVED ? 'bg-brand-accent text-black' : 'bg-red-400 text-white'}`}>
                                        {item.status === VerificationStatus.APPROVED ? t.home.approved : t.home.rejected}
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="p-3 bg-white flex items-center justify-between">
                            <div className="flex gap-4">
                                <button onClick={() => handleToggleLike(item.id)} className={`flex items-center gap-1.5 font-bold text-sm transition-transform active:scale-90 ${hasLiked ? 'text-red-500' : 'text-gray-400'}`}>
                                    <Heart size={24} fill={hasLiked ? "currentColor" : "none"} strokeWidth={2.5} />
                                    <span>{item.likes.length || ''}</span>
                                </button>
                                <button onClick={() => setOpenCommentsId(openCommentsId === item.id ? null : item.id)} className="flex items-center gap-1.5 font-bold text-sm text-gray-400 hover:text-black">
                                    <MessageCircle size={24} strokeWidth={2.5} />
                                    <span>{item.comments.length || ''}</span>
                                </button>
                            </div>
                        </div>
                        {openCommentsId === item.id && (
                            <div className="bg-gray-50 p-4 border-t border-gray-100">
                                <div className="space-y-3 mb-4 max-h-32 overflow-y-auto no-scrollbar">
                                    {item.comments.map(c => (
                                        <div key={c.id} className="text-sm text-gray-600"><span className="font-bold text-black mr-2 bg-white px-2 py-0.5 rounded-md shadow-sm">{users.find(u => u.id === c.userId)?.name}</span>{c.text}</div>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input value={commentText} onChange={e => setCommentText(e.target.value)} className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 font-medium text-xs outline-none focus:border-gray-400" placeholder={t.home.writeComment} onKeyDown={e => e.key === 'Enter' && handlePostComment(item.id)} />
                                    <button onClick={() => handlePostComment(item.id)} className="bg-black text-white p-2 rounded-xl active:scale-95"><ArrowRight size={16} /></button>
                                </div>
                            </div>
                        )}
                    </div>
                    );
                })
                )}
            </>
        )}
    </div>
  );

  const renderTasks = () => (
    <div className="px-4 pb-32 pt-4">
      <div className="mb-4">
         <button onClick={() => { setEditingTask(null); setShowCreateModal('TASK'); }} className="w-full bg-white text-black p-4 rounded-2xl shadow-md flex items-center justify-center gap-2 font-bold hover:translate-y-1 transition-all active:scale-[0.99]">
             <Plus size={24} strokeWidth={3} /> {t.tasks.create}
         </button>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {channelTasks.map((task, idx) => {
            const colors = ['bg-brand-primary', 'bg-brand-blue', 'bg-brand-accent', 'bg-brand-pink'];
            const colorClass = colors[idx % colors.length];
            return (
              <div key={task.id} onClick={() => handleTaskClick(task)} className={`group relative flex rounded-[2rem] overflow-hidden cursor-pointer ${colorClass} shadow-md active:scale-[0.99] transition-transform`}>
                <button onClick={(e) => handleEditTask(e, task)} className="absolute top-3 right-3 p-1.5 text-black/50 hover:text-black hover:bg-white/50 rounded-full transition-colors z-20"><Pencil size={16} /></button>
                <div className="flex-1 p-5 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/40 backdrop-blur-sm flex items-center justify-center text-3xl shrink-0">
                        {task.icon}
                    </div>
                    <div>
                        <h3 className="font-black text-lg text-black leading-tight mb-1">{task.title}</h3>
                        <p className="text-xs text-black/60 font-bold uppercase tracking-wide max-w-[150px] truncate">{task.description}</p>
                    </div>
                </div>
                <div className="w-20 border-l border-black/5 flex flex-col items-center justify-center bg-white/20 relative backdrop-blur-sm">
                     <span className="font-black text-black text-xl">{task.stars}</span>
                     <Star size={16} className="text-black fill-black mt-1" />
                </div>
              </div>
            );
        })}
      </div>
    </div>
  );

  const renderStore = () => (
    <div className="px-4 pb-32 pt-4">
       <div className="mb-4">
         <button onClick={() => { setEditingTask(null); setShowCreateModal('REWARD'); }} className="w-full bg-white text-black p-4 rounded-2xl shadow-md flex items-center justify-center gap-2 font-bold hover:translate-y-1 transition-all">
             <Plus size={24} strokeWidth={3} /> {t.store.create}
         </button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {channelRewards.map((reward, idx) => {
          const canAfford = currentUser && currentUser.stars >= reward.cost;
          const bgColors = ['bg-brand-blue', 'bg-brand-pink', 'bg-brand-primary', 'bg-brand-accent'];
          return (
            <div key={reward.id} className={`p-5 rounded-[2rem] shadow-sm flex flex-col justify-between aspect-square group relative ${canAfford ? bgColors[idx % 4] : 'bg-gray-100 opacity-60'}`}>
              <div className="text-center flex-1 flex flex-col items-center justify-center">
                <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{reward.emoji}</div>
                <h3 className="font-black text-base leading-tight mb-1 text-black">{reward.title}</h3>
                <p className="text-[10px] text-black/50 font-bold uppercase">{reward.description}</p>
              </div>
              <button onClick={() => handleBuyReward(reward)} disabled={!canAfford} className={`mt-2 w-full py-3 rounded-xl text-xs font-black flex items-center justify-center gap-1 transition-all active:scale-95 ${canAfford ? 'bg-white text-black shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                {reward.cost} <Star size={12} fill={canAfford ? "black" : "gray"} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderStats = () => (
      <div className="px-4 pb-32 pt-4">
          <div className="bg-white rounded-[2.5rem] shadow-medium p-6 min-h-[50vh]">
              <div className="flex bg-gray-50 p-1.5 rounded-2xl mb-6">
                  {(['WEEK', 'MONTH', 'YEAR'] as TimeRange[]).map(r => (
                      <button key={r} onClick={() => setStatsTimeRange(r)} className={`flex-1 py-2 font-black text-xs rounded-xl transition-all ${statsTimeRange === r ? 'bg-brand-primary text-black shadow-sm' : 'text-gray-400'}`}>{r === 'WEEK' ? t.stats.week : r === 'MONTH' ? t.stats.month : t.stats.year}</button>
                  ))}
              </div>
              <div className="space-y-4">
                  {memberStats.map((stat, idx) => (
                      <div key={stat.user?.id} className="bg-brand-bg p-4 rounded-2xl flex items-center gap-4">
                          <div className="relative">
                              <img src={stat.user?.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" />
                              {idx === 0 && <div className="absolute -top-2 -right-2 bg-brand-primary p-1.5 rounded-full border border-white shadow-sm"><Trophy size={14} className="text-black" /></div>}
                          </div>
                          <div className="flex-1">
                              <h4 className="font-black text-base text-black">{stat.user?.name}</h4>
                              <p className="text-[10px] font-bold bg-white text-black inline-block px-2 py-0.5 rounded-md mt-1 shadow-sm">{stat.nickname}</p>
                          </div>
                          <div className="text-right">
                              <span className="font-black text-xl text-black">{stat.totalStars}</span>
                              <p className="text-[9px] font-bold text-gray-400 uppercase">YILDIZ</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>
  );

  const renderChannelDetail = () => {
    if(!currentChannel) return null;
    return (
        <div className="flex flex-col h-full bg-brand-bg min-h-screen">
             {/* Huge Yellow Header */}
             <div className="bg-brand-primary pt-12 pb-8 px-6 rounded-b-[3rem] shadow-medium relative z-40">
                 <div className="flex justify-between items-start mb-8">
                     <button onClick={() => setCurrentChannel(null)} className="p-2 -ml-2 rounded-full bg-white/20 hover:bg-white/40 text-black transition-colors backdrop-blur-md"><ChevronLeft size={24} strokeWidth={3} /></button>
                     <div className="flex gap-2">
                        <button onClick={inviteLink} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 hover:bg-white/40 text-black transition-colors backdrop-blur-md font-bold text-xs"><Share2 size={16} strokeWidth={2.5}/> {t.home.invite}</button>
                        <button onClick={() => setShowSettingsModal(true)} className="p-2 rounded-full bg-white/20 hover:bg-white/40 text-black transition-colors backdrop-blur-md"><Settings size={20} strokeWidth={2.5}/></button>
                     </div>
                 </div>
                 <div className="mb-8">
                     <div className="text-5xl mb-4">{currentChannel.icon}</div>
                     <h1 className="text-4xl font-black text-black leading-none mb-2">{currentChannel.name}</h1>
                     <p className="text-sm text-black/60 font-bold">Discover, Create, Enjoy</p>
                 </div>
                 <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                     <button onClick={() => setChannelSubTab('FEED')} className={`px-6 py-3 rounded-full text-xs font-black whitespace-nowrap transition-all ${channelSubTab === 'FEED' ? 'bg-black text-white shadow-lg' : 'bg-white text-black shadow-sm hover:bg-gray-50'}`}>{t.home.tabs.feed}</button>
                     <button onClick={() => setChannelSubTab('TASKS')} className={`px-6 py-3 rounded-full text-xs font-black whitespace-nowrap transition-all ${channelSubTab === 'TASKS' ? 'bg-black text-white shadow-lg' : 'bg-white text-black shadow-sm hover:bg-gray-50'}`}>{t.home.tabs.tasks}</button>
                     <button onClick={() => setChannelSubTab('STORE')} className={`px-6 py-3 rounded-full text-xs font-black whitespace-nowrap transition-all ${channelSubTab === 'STORE' ? 'bg-black text-white shadow-lg' : 'bg-white text-black shadow-sm hover:bg-gray-50'}`}>{t.home.tabs.store}</button>
                     <button onClick={() => setChannelSubTab('STATS')} className={`px-6 py-3 rounded-full text-xs font-black whitespace-nowrap transition-all ${channelSubTab === 'STATS' ? 'bg-black text-white shadow-lg' : 'bg-white text-black shadow-sm hover:bg-gray-50'}`}>{t.home.tabs.stats}</button>
                 </div>
             </div>
             <div className="flex-1">
                 {channelSubTab === 'FEED' && renderFeed()}
                 {channelSubTab === 'TASKS' && renderTasks()}
                 {channelSubTab === 'STORE' && renderStore()}
                 {channelSubTab === 'STATS' && renderStats()}
             </div>
        </div>
    )
  }

  const renderChannelList = () => {
      const myChannels = channels.filter(c => c.members.includes(currentUser?.id || ''));
      return (
          <div className="flex flex-col h-full bg-brand-bg min-h-screen p-6 pb-32">
              <div className="flex justify-between items-center mb-8 pt-6">
                  <h1 className="text-3xl font-black text-black">{t.home.title}</h1>
                  <button onClick={() => { setShowCreateModal('CHANNEL'); setChannelMode('CREATE'); }} className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg hover:translate-y-1 hover:shadow-md transition-all">
                      <Plus size={16} /> {t.home.createChannel}
                  </button>
              </div>
              {myChannels.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                      <Layout size={64} className="text-black mb-4" />
                      <p className="text-black font-bold text-lg max-w-xs">{t.home.noChannels}</p>
                      <p className="text-sm text-gray-500 mt-2 font-medium">{t.home.joinOrcreate}</p>
                  </div>
              ) : (
                  <div className="grid grid-cols-1 gap-6">
                      {myChannels.map((channel, idx) => {
                          const bgColors = ['bg-brand-accent', 'bg-brand-pink', 'bg-brand-blue'];
                          return (
                            <div key={channel.id} onClick={() => { setCurrentChannel(channel); setChannelSubTab('FEED'); }} className={`p-6 rounded-[2.5rem] shadow-md cursor-pointer hover:translate-y-1 hover:shadow-sm transition-all active:scale-[0.98] group relative overflow-hidden ${bgColors[idx % 3]}`}>
                                <div className="relative z-10 flex items-center gap-4">
                                    <div className="w-20 h-20 bg-white/40 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl">
                                        {channel.icon}
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-black mb-1">{channel.name}</h2>
                                        <p className="text-xs font-bold text-black/60 uppercase tracking-wide bg-white/30 px-2 py-1 rounded-md inline-block">{channel.members.length} {t.home.memberRank.split('•')[0]}</p>
                                    </div>
                                    <div className="ml-auto bg-black p-3 rounded-full text-white transition-colors">
                                        <ArrowRight size={24} />
                                    </div>
                                </div>
                            </div>
                          )
                      })}
                  </div>
              )}
          </div>
      );
  }
  
  const renderAuth = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-brand-bg text-black">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black mb-2 text-black tracking-tight">Gains</h1>
          <p className="text-gray-500 font-bold">{t.auth.subtitle}</p>
        </div>
        <div className="bg-white p-1.5 rounded-2xl flex mb-8 shadow-sm">
          <button onClick={() => setAuthMode('LOGIN')} className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${authMode === 'LOGIN' ? 'bg-brand-primary text-black shadow-sm' : 'text-gray-400'}`}>{t.auth.loginTab}</button>
          <button onClick={() => setAuthMode('REGISTER')} className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${authMode === 'REGISTER' ? 'bg-brand-primary text-black shadow-sm' : 'text-gray-400'}`}>{t.auth.registerTab}</button>
        </div>
        <form onSubmit={handleAuth} className="space-y-4">
          {authMode === 'REGISTER' && (
            <div>
              <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.auth.nameLabel}</label>
              <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} className="w-full bg-white rounded-xl p-4 font-bold text-black outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all shadow-sm" placeholder="Adın Soyadın" required />
            </div>
          )}
          <div>
             <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.auth.emailLabel}</label>
             <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-white rounded-xl p-4 font-bold text-black outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all shadow-sm" placeholder="ornek@email.com" required />
          </div>
          <div>
             <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.auth.passwordLabel}</label>
             <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-white rounded-xl p-4 font-bold text-black outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all shadow-sm" placeholder="••••••••" required />
          </div>
          {authMode === 'REGISTER' && (
               <div>
                  <label className="block text-[10px] font-black text-gray-400 mb-2 ml-1">PROFİL FOTOĞRAFI</label>
                  <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center overflow-hidden relative shadow-sm border border-gray-100">
                          {authAvatarPreview ? <img src={authAvatarPreview} className="w-full h-full object-cover" /> : <UserIcon size={24} className="text-gray-300" />}
                      </div>
                      <label className="bg-black text-white px-5 py-3 rounded-xl text-xs font-bold cursor-pointer hover:scale-105 transition-transform shadow-md">
                          Fotoğraf Seç
                          <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if(file) {
                                  try {
                                      const resized = await resizeImage(file, 300);
                                      setAuthAvatarPreview(resized);
                                  } catch(err) {}
                              }
                          }} />
                      </label>
                  </div>
               </div>
          )}
          <button type="submit" disabled={authLoading} className="w-full bg-black text-white py-4 rounded-xl font-black text-lg shadow-lg mt-6 hover:translate-y-1 hover:shadow-md transition-all disabled:opacity-70 disabled:scale-100">
             {authLoading ? '...' : (authMode === 'LOGIN' ? t.auth.loginBtn : t.auth.registerBtn)}
          </button>
        </form>
        {isEmailSent && (
            <div className="mt-6 p-4 bg-green-50 rounded-xl flex items-start gap-3 shadow-sm">
                <CheckCircle2 size={24} className="text-green-600 shrink-0 mt-0.5" />
                <div>
                    <h4 className="font-black text-black text-sm">{t.auth.verifyTitle}</h4>
                    <p className="text-xs font-bold text-black/70 mt-1">{t.auth.verifyText}</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );

  const renderNotifications = () => {
    const myNotifications = feedItems.filter(item => {
        if (!currentUser) return false;
        const likedByOthers = item.userId === currentUser.id && item.likes.length > 0 && item.likes.some(id => id !== currentUser.id);
        const commentedByOthers = item.userId === currentUser.id && item.comments.some(c => c.userId !== currentUser.id);
        const statusChanged = item.userId === currentUser.id && item.status !== VerificationStatus.PENDING;
        return likedByOthers || commentedByOthers || statusChanged;
    });

    return (
        <div className="pb-32 px-4 pt-12 bg-brand-bg min-h-screen">
             <h2 className="text-3xl font-black text-black mb-8 px-2">{t.notifications.title}</h2>
             {myNotifications.length === 0 ? (
                 <div className="text-center py-20">
                     <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-300">
                         <Bell size={32} strokeWidth={2} />
                     </div>
                     <p className="text-gray-400 font-bold text-sm">{t.notifications.noNotifs}</p>
                 </div>
             ) : (
                 <div className="space-y-4">
                     {myNotifications.map(item => {
                         return (
                            <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm flex gap-4">
                                <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center text-2xl shrink-0">
                                    {tasks.find(t => t.id === item.taskId)?.icon || '⚡️'}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-black">{item.taskTitle}</p>
                                    <p className="text-xs text-gray-500 mt-1 font-medium">
                                        {item.status === VerificationStatus.APPROVED ? t.notifications.approved : 'Etkileşim aldı.'}
                                    </p>
                                </div>
                            </div>
                         )
                     })}
                 </div>
             )}
        </div>
    )
  }
  
  const renderProfile = () => {
    if (!currentUser) return null;
    return (
      <div className="px-6 pt-12 pb-32 min-h-screen bg-brand-bg">
        <div className="flex flex-col items-center mb-8">
           <div className="relative mb-4">
              <img src={currentUser.avatar} className="w-32 h-32 rounded-full border-4 border-white shadow-medium object-cover bg-white" />
              <label className="absolute bottom-0 right-0 bg-brand-primary p-2 rounded-full cursor-pointer shadow-md hover:scale-110 transition-transform text-black">
                  <Pencil size={16} />
                  <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
              </label>
           </div>
           <h1 className="text-3xl font-black text-black mb-1">{currentUser.name}</h1>
           <div className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full shadow-md">
              <span className="font-black text-lg">{currentUser.stars}</span>
              <Star size={16} fill="white" />
           </div>
        </div>

        <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-card">
                <h3 className="font-black text-black mb-4 flex items-center gap-2">
                    <Settings size={20} />
                    {t.settings.general}
                </h3>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="font-bold text-sm text-gray-600">{t.settings.language}</span>
                    <button onClick={() => setLanguage(l => l === 'TR' ? 'EN' : 'TR')} className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-black">
                        {language === 'TR' ? 'TR' : 'EN'}
                    </button>
                </div>
                 <div className="flex items-center justify-between py-2">
                    <span className="font-bold text-sm text-gray-600">{t.settings.darkMode}</span>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className={`w-12 h-6 rounded-full flex items-center p-0.5 transition-colors ${isDarkMode ? 'bg-black justify-end' : 'bg-gray-200 justify-start'}`}>
                        <div className={`w-4 h-4 rounded-full shadow-sm ${isDarkMode ? 'bg-white' : 'bg-white'}`}></div>
                    </button>
                </div>
            </div>

            <button onClick={handleLogout} className="w-full bg-red-50 text-red-500 p-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-sm hover:bg-red-100 transition-colors">
                <LogOut size={20} />
                {t.settings.logout}
            </button>
            <div className="text-center mt-8">
                <p className="text-[10px] font-bold text-gray-400">{t.settings.version}</p>
            </div>
        </div>
      </div>
    );
  };

  const renderCreateModalContent = () => {
      const isReward = showCreateModal === 'REWARD';
      const editing = editingTask;
      return (
          <>
            <h2 className="text-2xl font-black mb-6 text-black">
                {isReward ? t.store.create : (editing ? t.tasks.update : t.tasks.create)}
            </h2>
            <form onSubmit={(e) => { e.preventDefault(); handleCreateOrEdit(new FormData(e.currentTarget)); }} className="space-y-4">
                <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.tasks.form.title}</label>
                    <input name="title" defaultValue={editing?.title} required className="w-full bg-gray-50 rounded-xl p-4 text-black font-bold outline-none focus:ring-2 focus:ring-brand-primary/50" placeholder={isReward ? t.tasks.form.titlePhReward : t.tasks.form.titlePhTask} />
                </div>
                <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.tasks.form.desc}</label>
                    <input name="desc" defaultValue={editing?.description} required className="w-full bg-gray-50 rounded-xl p-4 text-black font-bold outline-none focus:ring-2 focus:ring-brand-primary/50" />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{isReward ? t.tasks.form.cost : t.tasks.form.stars}</label>
                        <input type="number" name="value" defaultValue={editing ? editing.stars : ''} required className="w-full bg-gray-50 rounded-xl p-4 text-black font-bold outline-none focus:ring-2 focus:ring-brand-primary/50" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{isReward ? t.tasks.form.emoji : t.tasks.form.icon}</label>
                        <input name="icon" defaultValue={editing?.icon} className="w-full bg-gray-50 rounded-xl p-4 text-black font-bold outline-none focus:ring-2 focus:ring-brand-primary/50 text-center" placeholder={isReward ? "🎁" : "✨"} />
                    </div>
                </div>
                <button type="submit" className="w-full bg-black text-white font-black py-4 rounded-xl shadow-lg mt-6 hover:translate-y-1 hover:shadow-md transition-all">
                    {editing ? t.tasks.update : t.tasks.add}
                </button>
            </form>
          </>
      );
  };

  const renderSettingsModal = () => {
      return (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-[2rem] shadow-float p-6 relative overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-black">{t.settings.title}</h2>
                    <button onClick={() => setShowSettingsModal(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-black transition-colors"><X size={20} strokeWidth={2.5} /></button>
                </div>
                <div className="space-y-4">
                    {currentChannel && (
                        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                             <h3 className="font-black text-red-900 mb-2 flex items-center gap-2"><AlertTriangle size={18}/> {t.settings.channelMgmt}</h3>
                             <button onClick={handleDeleteChannel} className="w-full bg-white text-red-600 border border-red-200 p-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-colors shadow-sm">
                                <Trash2 size={18} />
                                {t.settings.deleteChannel}
                             </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      );
  };

  // --- RENDER MAIN ---

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-primary selection:text-black text-black">
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-sm px-4 z-[70] flex flex-col gap-2 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className={`p-4 rounded-2xl shadow-float flex items-center gap-3 transition-all duration-300 animate-in slide-in-from-top-4 fade-in ${n.type === 'success' ? 'bg-green-100 text-black' : n.type === 'error' ? 'bg-red-100 text-black' : 'bg-blue-100 text-black'}`}>
            {n.type === 'success' ? <CheckCircle2 size={24} className="text-black" /> : n.type === 'error' ? <AlertTriangle size={24} className="text-black" /> : <Bell size={24} className="text-black" />}
            <span className="text-sm font-black">{n.message}</span>
          </div>
        ))}
      </div>

      <main className="max-w-md mx-auto min-h-screen relative bg-brand-bg shadow-2xl overflow-hidden">
        {currentUser ? (
            <>
                {showWelcomeAnimation && renderWelcomeAnimation()}
                {activeTab === Tab.HOME && (currentChannel ? renderChannelDetail() : renderChannelList())}
                {activeTab === Tab.PROFILE && renderProfile()}
                {activeTab === Tab.NOTIFICATIONS && renderNotifications()}
            </>
        ) : (
            showOnboarding ? renderOnboarding() : renderAuth()
        )}
      </main>

      {currentUser && <NavBar currentTab={activeTab} setTab={setActiveTab} />}
      
      <CameraModal 
        isOpen={isCameraOpen} 
        onClose={() => setIsCameraOpen(false)} 
        onCapture={handleTaskSubmit}
        taskTitle={selectedTask?.title || ''}
        labels={t.camera}
      />

      {/* Shared Modals with new styles */}
      {showCreateModal && showCreateModal !== 'CHANNEL' && (
          <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-md rounded-[2rem] shadow-float p-8 relative">
                  <button onClick={() => setShowCreateModal(null)} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-black transition-colors"><X size={20} strokeWidth={2.5} /></button>
                  {renderCreateModalContent()}
              </div>
          </div>
      )}
      
       {showCreateModal === 'CHANNEL' && (
            <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-white w-full max-w-md rounded-[2rem] shadow-float p-8 relative">
                    <button onClick={() => setShowCreateModal(null)} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-black transition-all"><X size={20} strokeWidth={2.5} /></button>
                    
                    <h2 className="text-2xl font-black mb-6 text-black">{t.channel.createTitle}</h2>
                    
                    {/* Channel Mode Toggle */}
                    <div className="bg-gray-100 p-1 rounded-xl flex mb-6">
                        <button onClick={() => setChannelMode('CREATE')} className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${channelMode === 'CREATE' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}>
                            {t.channel.tabCreate}
                        </button>
                        <button onClick={() => setChannelMode('JOIN')} className={`flex-1 py-2 rounded-lg text-xs font-black transition-all ${channelMode === 'JOIN' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}>
                            {t.channel.tabJoin}
                        </button>
                    </div>

                    {channelMode === 'CREATE' ? (
                        <form onSubmit={(e) => { e.preventDefault(); handleCreateOrEdit(new FormData(e.currentTarget)); }} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.channel.nameLabel}</label>
                                <input name="name" required className="w-full bg-brand-bg rounded-xl p-4 text-black font-bold outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Bizim Ev" />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 mb-2 ml-1">{t.channel.iconLabel}</label>
                                <div className="grid grid-cols-6 gap-2">
                                    {CHANNEL_ICONS.map(icon => (
                                        <button key={icon} type="button" onClick={() => setNewChannelIcon(icon)} className={`aspect-square flex items-center justify-center text-xl rounded-xl transition-all shadow-sm ${newChannelIcon === icon ? 'bg-brand-primary text-black' : 'bg-white hover:bg-gray-50'}`}>{icon}</button>
                                    ))}
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-black text-white font-black py-4 rounded-xl shadow-lg mt-6 hover:translate-y-1 hover:shadow-md transition-all">{t.channel.createBtn}</button>
                        </form>
                    ) : (
                        <div className="space-y-4">
                            <div className="text-center mb-4">
                                <div className="w-16 h-16 bg-brand-primary/20 rounded-full flex items-center justify-center mx-auto mb-3 text-brand-primary">
                                    <Hash size={32} />
                                </div>
                                <p className="text-sm font-bold text-gray-500">{t.channel.joinDesc}</p>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 mb-1 ml-1">{t.channel.codeLabel}</label>
                                <input 
                                    value={joinCode}
                                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                                    className="w-full bg-brand-bg rounded-xl p-4 text-black font-black text-center text-2xl tracking-widest outline-none focus:ring-2 focus:ring-brand-primary uppercase" 
                                    placeholder={t.channel.codePlaceholder}
                                    maxLength={6}
                                />
                            </div>
                            <button onClick={() => handleJoinByCode(joinCode)} disabled={joinCode.length < 6} className="w-full bg-black text-white font-black py-4 rounded-xl shadow-lg mt-6 hover:translate-y-1 hover:shadow-md transition-all disabled:opacity-50 disabled:translate-y-0">
                                {t.channel.joinBtn}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        )}

      {showSettingsModal && renderSettingsModal()}
    </div>
  );
};

export default App;
