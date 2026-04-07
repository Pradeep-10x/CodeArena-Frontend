interface SettingsSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function SettingsSidebar({
  activeSection,
  setActiveSection,
}: SettingsSidebarProps) {
  const sections = ["General Settings", "Account", "Privacy"];

  return (
    <div className="glass-card rounded-xl p-6 backdrop-blur-sm border border-border-void/60 ">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">Settings</h2>
        <p className="text-text-muted text-sm">Manage your account preferences</p>
      </div>
      
      <div className="space-y-2">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
              activeSection === section
                ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-neon border border-border-void shadow-lg shadow-cyan-500/25"
                : "text-text-muted hover:text-neon/70 hover:bg-neon/5 border border-transparent hover:border-border-void/60"
            }`}
          >
            {section}
          </button>
        ))}
      </div>
    </div>
  );
}
