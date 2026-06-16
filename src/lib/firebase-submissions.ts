"use client";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb } from "@/lib/firebase";

export type PodcastApplicationInput = {
  name: string;
  socialHandle: string;
  guestReason: string;
  suggestedTopic: string;
  sourcePath: string;
};

export type ContactSubmissionInput = {
  name: string;
  email: string;
  inquiryType: string;
  brandCompany: string;
  message: string;
  sourcePath: string;
};

export async function savePodcastApplication(input: PodcastApplicationInput) {
  const db = getFirebaseDb();

  return addDoc(collection(db, "podcast_applications"), {
    name: input.name,
    socialHandle: input.socialHandle,
    guestReason: input.guestReason,
    suggestedTopic: input.suggestedTopic,
    sourcePath: input.sourcePath,
    createdAt: serverTimestamp(),
  });
}

export async function saveContactSubmission(input: ContactSubmissionInput) {
  const db = getFirebaseDb();

  return addDoc(collection(db, "contact_submissions"), {
    name: input.name,
    email: input.email,
    inquiryType: input.inquiryType,
    brandCompany: input.brandCompany,
    message: input.message,
    sourcePath: input.sourcePath,
    createdAt: serverTimestamp(),
  });
}

