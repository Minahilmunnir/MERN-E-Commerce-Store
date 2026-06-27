const Message = ({ variant = "info", children }) => {
  const variants = {
    success: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    danger: "bg-red-500/10 border-red-500/30 text-red-400",
    warning: "bg-amber-500/10 border-amber-500/30 text-amber-400",
    info: "bg-blue-500/10 border-blue-500/30 text-blue-400",
  };

  const icons = {
    success: "✓",
    danger: "✕",
    warning: "⚠",
    info: "ℹ",
  };

  const cls = variants[variant] || variants.info;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${cls} fade-in`}>
      <span className="font-bold mt-0.5">{icons[variant] || icons.info}</span>
      <span className="text-sm">{children}</span>
    </div>
  );
};

export default Message;
