import React from 'react';
import { useAuthRole } from '../../context/AuthRoleContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';
import { 
  X, 
  CheckCircle2, 
  User, 
  Stethoscope, 
  Building2, 
  ShieldAlert, 
  Factory, 
  Wrench, 
  ShieldCheck 
} from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoRoleSwitcherModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const { role, setRole } = useAuthRole();
  const { t, language } = useLanguage();

  if (!isOpen) return null;

  const roles: Array<{
    id: UserRole;
    name: string;
    persona: string;
    desc: string;
    icon: any;
    color: string;
  }> = [
    {
      id: 'Farmer',
      name: t('role_farmer'),
      persona: 'Ramesh Patil (Satara)',
      desc: language === 'mr' ? 'मोबाइल-प्रथम तपासणी, मराठी व्हॉइस सल्ला, सायलेज खड्डा स्थिती व दूध नुकसान अंदाज.' : language === 'hi' ? 'मोबाइल-प्रथम परीक्षण, हिंदी वॉइस सलाह, साइलेज गड्ढा निगरानी व दूध नुकसान अनुमान।' : 'Mobile-first field testing, vernacular audio advisories, silage bunker status, economic loss estimates.',
      icon: User,
      color: 'bg-green-100 text-green-700'
    },
    {
      id: 'Veterinarian',
      name: t('role_vet'),
      persona: 'Dr. Sunita Kulkarni (B.V.Sc)',
      desc: language === 'mr' ? 'वैद्यकीय मूल्यांकन, सखोल पोषण पृथक्करण आणि आहार संतुलन शिफारसी.' : language === 'hi' ? 'चिकित्सीय मूल्यांकन, गहन पोषण विश्लेषण एवं संतुलित आहार सिफारिशें।' : 'Clinical evaluation, detailed laboratory-level spectrograms, CP & TDN ration formulation.',
      icon: Stethoscope,
      color: 'bg-blue-100 text-blue-700'
    },
    {
      id: 'Cooperative',
      name: t('role_coop'),
      persona: 'Vikram Jadhav (Quality Head, Mahanand)',
      desc: language === 'mr' ? 'दूध संघ पातळीवर गुणवत्ता नियंत्रण, बॅच ट्रॅकिंग आणि दूध संकलन केंद्र विश्लेषण.' : language === 'hi' ? 'संघ स्तर पर गुणवत्ता नियंत्रण, बैच ट्रैकिंग एवं दुग्ध संकलन केंद्र विश्लेषण।' : 'Bulk testing oversight, FPO batch tracing, pass/fail trends, milk collection route analytics.',
      icon: Building2,
      color: 'bg-teal-100 text-teal-700'
    },
    {
      id: 'Authority',
      name: t('role_authority'),
      persona: 'Dr. P.K. Sharma (DAHD Inspector)',
      desc: language === 'mr' ? 'प्रादेशिक विषारी बुरशी (अॅफ्लाटॉक्सिन) निरीक्षण आणि सरकारी बीआयएस मानक पडताळणी.' : language === 'hi' ? 'क्षेत्रीय विषाक्त फफूंद निगरानी और सरकारी बीआईएस मानक सत्यापन।' : 'Regional contamination surveillance, Aflatoxin cluster heatmaps, statutory BIS compliance audits.',
      icon: ShieldAlert,
      color: 'bg-purple-100 text-purple-700'
    },
    {
      id: 'Supplier',
      name: t('role_supplier'),
      persona: 'Rajesh Agro Feed Mills (Sangli)',
      desc: language === 'mr' ? 'कारखाना बॅच नोंदणी, डिजिटल खाद्य पासपोर्ट आणि क्यूआर कोड निर्मिती.' : language === 'hi' ? 'मिल बैच पंजीकरण, डिजिटल आहार पासपोर्ट और क्यूआर कोड निर्माण।' : 'Lot registration, production batch QR code generation, guaranteed nutrition declarations.',
      icon: Factory,
      color: 'bg-amber-100 text-amber-700'
    },
    {
      id: 'Technician',
      name: t('role_technician'),
      persona: 'Sanjay More (Baramati Route)',
      desc: language === 'mr' ? 'हार्डवेअर सेन्सर कॅलिब्रेशन आणि थेट गोठ्यात जाऊन तपासणी करणे.' : language === 'hi' ? 'हार्डवेयर सेंसर कैलिब्रेशन और बाड़े में त्वरित जांच कार्य।' : 'Hardware sensor calibration, pH electrode diagnostics, multi-farm rapid screening runs.',
      icon: Wrench,
      color: 'bg-slate-100 text-slate-700'
    },
    {
      id: 'Admin',
      name: t('role_admin'),
      persona: 'Central Platform Console',
      desc: language === 'mr' ? 'एआय मॉडेल व्यवस्थापन, बीआयएस नियम मर्यादा आणि डेटाबेस सिंक व्यवस्था.' : language === 'hi' ? 'एआई मॉडल प्रबंधन, बीआईएस नियम सीमाएं और डेटाबेस सिंक प्रबंधन।' : 'AI model versioning, BIS rule thresholds, offline sync logs, audit trails.',
      icon: ShieldCheck,
      color: 'bg-rose-100 text-rose-700'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-content-primary/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-card-lg shadow-modal border border-canvas-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-canvas-border bg-canvas-bg">
          <div>
            <h2 className="text-lg font-bold text-content-primary">
              {t('demo_role_title')}
            </h2>
            <p className="text-xs text-content-secondary">
              {t('demo_role_sub')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-content-secondary hover:text-content-primary hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Roles Grid */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-2.5">
          {roles.map((r) => {
            const isSelected = role === r.id;
            const Icon = r.icon;
            return (
              <div
                key={r.id}
                onClick={() => {
                  setRole(r.id);
                  onClose();
                }}
                className={`p-3.5 rounded-card border transition cursor-pointer flex items-start gap-4 ${
                  isSelected
                    ? 'border-brand-primary bg-brand-light/50 ring-2 ring-brand-primary/20'
                    : 'border-canvas-border hover:border-brand-primary/40 hover:bg-canvas-bg/80'
                }`}
              >
                <div className={`p-2.5 rounded-btn flex items-center justify-center ${r.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-content-primary">{r.name}</span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-xs font-bold text-brand-primary">
                        <CheckCircle2 className="w-4 h-4" /> Active
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-medium text-brand-dark/80 mt-0.5">{r.persona}</div>
                  <div className="text-[11px] text-content-secondary mt-1">{r.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-canvas-border bg-canvas-bg flex justify-between items-center text-xs text-content-secondary">
          <span>Prototype Presentation Mode</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-btn bg-brand-primary text-white font-semibold hover:bg-brand-dark transition"
          >
            {t('role_done_btn')}
          </button>
        </div>
      </div>
    </div>
  );
};
