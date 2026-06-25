"use client";

import { useRef } from "react";
import { motion } from "motion/react";

import type { ExtractedProfile } from "@/actions/profile";
import type { Profile } from "@/types";

import { ProfileForm, ProfileFormHandle } from "./ProfileForm";
import { ResumeSection } from "./ResumeSection";

type Props = {
  profile: Profile | null;
};

export function ProfilePageClient({ profile }: Props) {
  const formRef = useRef<ProfileFormHandle>(null);

  function handleExtracted(data: ExtractedProfile) {
    formRef.current?.applyExtracted(data);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="mx-auto max-w-[1440px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
        <ResumeSection existingResumeUrl={profile?.resume_pdf_url ?? null} onExtracted={handleExtracted} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <ProfileForm profile={profile} formRef={formRef} />
      </motion.div>
    </motion.div>
  );
}