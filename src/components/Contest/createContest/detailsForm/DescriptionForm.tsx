import React from "react";
import { ContestDetails } from "@/types/contest.types";

interface DescriptionFormProps {
  formData: ContestDetails;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
}

const DescriptionForm: React.FC<DescriptionFormProps> = ({
  formData,
  onChange,
}) => {
  return (
    <form className="space-y-6">
      <div>
        <label className="block text-text-secondary text-sm mb-2 font-medium">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={4}
          className="w-full glass-card border border-border-void/60
            focus:outline-none focus:border-cyan-500/40 transition-all duration-200 rounded-lg px-4 py-2 text-text-primary "
        />
      </div>

      <div>
        <label className="block text-text-secondary text-sm mb-2 font-medium">Rules</label>
        <textarea
          name="rules"
          value={formData.rules}
          onChange={onChange}
          rows={4}
          className="w-full glass-card border border-border-void/60
            focus:outline-none focus:border-cyan-500/40 transition-all duration-200 rounded-lg px-4 py-2 text-text-primary "
        />
      </div>

      <div>
        <label className="block text-text-secondary text-sm mb-2 font-medium">Prizes</label>
        <textarea
          name="prizes"
          value={formData.prizes}
          onChange={onChange}
          rows={4}
          className="w-full glass-card border border-border-void/60
            focus:outline-none focus:border-cyan-500/40 transition-all duration-200 rounded-lg px-4 py-2 text-text-primary "
        />
      </div>

      <div>
        <label className="block text-text-secondary text-sm mb-2 font-medium">Score</label>
        <textarea
          name="score"
          value={formData.score}
          onChange={onChange}
          rows={4}
          className="w-full glass-card border border-border-void/60
            focus:outline-none focus:border-cyan-500/40 transition-all duration-200 rounded-lg px-4 py-2 text-text-primary "
        />
      </div>
    </form>
  );
};

export default DescriptionForm;
