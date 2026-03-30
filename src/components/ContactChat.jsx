import { useEffect, useRef, useCallback, useState } from "react";
import { Textarea } from "./Textarea";
import { cn } from "../lib/utils";
import {
  ArrowUpIcon,
  Paperclip,
  Briefcase,
  Handshake,
  MessageSquare,
  Calendar,
  Wrench,
} from "lucide-react";

function useAutoResizeTextarea({ minHeight, maxHeight }) {
  const textareaRef = useRef(null);

  const adjustHeight = useCallback(
    (reset) => {
      const textarea = textareaRef.current;
      if (!textarea) return;

      if (reset) {
        textarea.style.height = `${minHeight}px`;
        return;
      }

      // Temporarily shrink to get the right scrollHeight
      textarea.style.height = `${minHeight}px`;

      // Calculate new height
      const newHeight = Math.max(
        minHeight,
        Math.min(
          textarea.scrollHeight,
          maxHeight ?? Number.POSITIVE_INFINITY
        )
      );

      textarea.style.height = `${newHeight}px`;
    },
    [minHeight, maxHeight]
  );

  useEffect(() => {
    // Set initial height
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = `${minHeight}px`;
    }
  }, [minHeight]);

  // Adjust height on window resize
  useEffect(() => {
    const handleResize = () => adjustHeight();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [adjustHeight]);

  return { textareaRef, adjustHeight };
}

export function ContactChat({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 60,
    maxHeight: 200,
  });

  const isFormValid = formData.name.trim() && formData.email.trim() && formData.message.trim();

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (isFormValid) {
        if (onSubmit) {
          onSubmit(formData);
        }
        setFormData({ name: '', email: '', message: '' });
        adjustHeight(true);
      }
    }
  };

  const handleSend = () => {
    if (isFormValid) {
      if (onSubmit) {
        onSubmit(formData);
      }
      setFormData({ name: '', email: '', message: '' });
      adjustHeight(true);
    }
  };

  const handleActionClick = (template) => {
    setFormData({ ...formData, message: template });
    adjustHeight();
    // Focus the textarea
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="flex flex-col w-full space-y-6">
      <div className="text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-dark-text-primary mb-3">
          Let's Start a Conversation
        </h2>
        <p className="text-dark-text-secondary">
          Tell me about your project, ask a question, or just say hi
        </p>
      </div>

      <div className="w-full">
        <div className="relative bg-dark-surface-200 rounded-xl border border-dark-border shadow-elevation-3">
          {/* Name and Email Fields */}
          <div className="p-4 pb-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                required
                className="w-full px-4 py-2.5 bg-dark-surface-300 border border-dark-border rounded-lg text-dark-text-primary text-sm placeholder:text-dark-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
              />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-2.5 bg-dark-surface-300 border border-dark-border rounded-lg text-dark-text-primary text-sm placeholder:text-dark-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Message Textarea */}
          <div className="overflow-y-auto">
            <Textarea
              ref={textareaRef}
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value });
                adjustHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Tell me about your project or question..."
              className={cn(
                "w-full px-4 py-3",
                "resize-none",
                "bg-transparent",
                "border-none",
                "text-dark-text-primary text-sm",
                "focus:outline-none",
                "focus-visible:ring-0 focus-visible:ring-offset-0",
                "placeholder:text-dark-text-tertiary placeholder:text-sm",
                "min-h-[60px]"
              )}
              style={{
                overflow: "hidden",
              }}
            />
          </div>

          <div className="flex items-center justify-between p-3 border-t border-dark-border">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="group p-2 hover:bg-dark-surface-300 rounded-lg transition-colors flex items-center gap-1"
              >
                <Paperclip className="w-4 h-4 text-dark-text-secondary" />
                <span className="text-xs text-dark-text-tertiary hidden group-hover:inline transition-opacity">
                  Attach
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSend}
                disabled={!isFormValid}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm transition-all duration-300",
                  isFormValid
                    ? "bg-accent-blue text-white hover:bg-accent-blue/90 shadow-glow-blue cursor-pointer"
                    : "bg-dark-surface-300 text-dark-text-tertiary border border-dark-border cursor-not-allowed opacity-50"
                )}
              >
                <div className="flex items-center gap-2">
                  <ArrowUpIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <ActionButton
            icon={<Briefcase className="w-4 h-4" />}
            label="New Project"
            onClick={() => handleActionClick("I'd like to discuss a new project idea...")}
          />
          <ActionButton
            icon={<Handshake className="w-4 h-4" />}
            label="Partnership"
            onClick={() => handleActionClick("I'm interested in exploring a partnership opportunity...")}
          />
          <ActionButton
            icon={<MessageSquare className="w-4 h-4" />}
            label="Quick Question"
            onClick={() => handleActionClick("I have a quick question about...")}
          />
          <ActionButton
            icon={<Calendar className="w-4 h-4" />}
            label="Schedule Call"
            onClick={() => handleActionClick("I'd like to schedule a call to discuss...")}
          />
          <ActionButton
            icon={<Wrench className="w-4 h-4" />}
            label="Support"
            onClick={() => handleActionClick("I need help with...")}
          />
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 px-4 py-2 bg-dark-surface-200 hover:bg-dark-surface-300 rounded-full border border-dark-border text-dark-text-tertiary hover:text-accent-blue hover:border-accent-blue transition-all duration-300"
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
}
