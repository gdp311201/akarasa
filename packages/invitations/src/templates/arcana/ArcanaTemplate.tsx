'use client';

import { useState } from 'react';
import type { InvitationData } from '@akarasa/types';
import { CoverGate, MusicPlayer } from '@akarasa/engine';
import {
  Cover, Quotes, Couple, Event, Dresscode, Verse,
  Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing,
} from '../../sections';
import type { RSVPSubmission } from '@akarasa/types';
import { arcanaConfig } from './config';

export interface ArcanaTemplateProps {
  data: InvitationData;
  onSubmitRSVP: (submission: RSVPSubmission) => Promise<void>;
  wishes?: Array<{ id: string; guestName: string; message: string; attendance: string; createdAt: string }>;
}

/**
 * ArcanaTemplate — reference implementation.
 *
 * Composes 13 sections in order defined by `arcanaConfig.sections`.
 * Uses CoverGate + MusicPlayer from @akarasa/engine.
 *
 * Template authors copy-paste this file for new templates, swap the
 * config import, and (optionally) tweak section order + custom wrapper styling.
 */
export function ArcanaTemplate({ data, onSubmitRSVP, wishes }: ArcanaTemplateProps) {
  const [coverOpened, setCoverOpened] = useState(false);

  return (
    <div
      className="akarasa-template akarasa-arcana"
      style={{
        '--main-color': arcanaConfig.palette.main,
        '--accent-color': arcanaConfig.palette.accent,
        '--bg-color': arcanaConfig.palette.background,
        '--text-color': arcanaConfig.palette.text,
        '--muted-color': arcanaConfig.palette.muted ?? '#555',
      } as React.CSSProperties}
    >
      {/* Cover Gate — fixed overlay until user clicks "Buka Undangan" */}
      <CoverGate
        greeting={data.guest.greeting}
        guestName={data.guest.name}
        openLabel={data.guest.openInvitationLabel}
        onOpen={() => setCoverOpened(true)}
      >
        <p className="font-body text-sm text-akar-pasir/80 mt-4">
          {data.cover.dateLabel}
        </p>
      </CoverGate>

      {/* Sections (always rendered, but body scroll locked until cover opens) */}
      <div
        className={coverOpened ? '' : 'pointer-events-none overflow-hidden h-screen'}
        style={{ overflowY: coverOpened ? 'auto' : 'hidden' }}
      >
        <Cover data={data.cover} />
        <Quotes data={data.quotes} />
        <Couple data={data.couple} />
        <Event data={data.event} />
        <Dresscode data={data.dresscode} />
        <Verse data={data.verse} />
        <Guest data={data.guest} />
        <Countdown data={data.countdown} />
        <RSVP
          data={data.rsvp}
          invitationId={data.id}
          onSubmit={onSubmitRSVP}
          wishes={wishes}
        />
        <LoveStory data={data.loveStory} />
        <Gallery data={data.gallery} />
        <Gift data={data.gift} />
        <Closing data={data.closing} />
      </div>

      {/* Floating music player — only after cover open */}
      {coverOpened && data.music.youtubeUrl && (
        <MusicPlayer
          videoId={extractYouTubeId(data.music.youtubeUrl)}
          autoplayOnCoverOpen={data.music.autoplayOnCoverOpen}
          color={arcanaConfig.palette.main}
        />
      )}
    </div>
  );
}

function extractYouTubeId(url: string): string {
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const match = url.match(p);
    if (match) return match[1]!;
  }
  return url;
}
