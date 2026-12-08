'use client';

import { useState, useEffect } from 'react';
import type { InvitationData, RSVPSubmission } from '@akarasa/types';
import { CoverGate, MusicPlayer } from '@akarasa/engine';
import {
  Cover, Quotes, Couple, Event, Dresscode, Verse,
  Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing,
  Rundown, WeddingFrame,
} from '../../sections';
import { heritageConfig } from './config';

export interface HeritageTemplateProps {
  data: InvitationData;
  onSubmitRSVP: (submission: RSVPSubmission) => Promise<void>;
  wishes?: Array<{ id: string; guestName: string; message: string; attendance: string; createdAt: string }>;
}

export function HeritageTemplate({ data, onSubmitRSVP, wishes }: HeritageTemplateProps) {
  const [coverOpened, setCoverOpened] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPreloaderDone(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="akarasa-template akarasa-heritage"
      style={{
        '--main-color': heritageConfig.palette.main,
        '--accent-color': heritageConfig.palette.accent,
        '--bg-color': heritageConfig.palette.background,
        '--text-color': heritageConfig.palette.text,
        '--muted-color': heritageConfig.palette.muted ?? '#8B8378',
      } as React.CSSProperties}
    >
      {preloaderDone && (
        <CoverGate
          greeting={data.guest.greeting}
          guestName={data.guest.name}
          openLabel={data.guest.openInvitationLabel}
          onOpen={() => setCoverOpened(true)}
        >
          <p className="text-sm opacity-70 mt-4">{data.cover.dateLabel}</p>
        </CoverGate>
      )}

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
        <RSVP data={data.rsvp} invitationId={data.id} onSubmit={onSubmitRSVP} wishes={wishes} />
        <LoveStory data={data.loveStory} />
        <Gallery data={data.gallery} />
        <Gift data={data.gift} />
        <Rundown data={data.event} />
        <WeddingFrame coupleName={data.cover.coupleName} />
        <Closing data={data.closing} />
      </div>

      {coverOpened && data.music.youtubeUrl && (
        <MusicPlayer
          videoId={extractYouTubeId(data.music.youtubeUrl)}
          autoplayOnCoverOpen={data.music.autoplayOnCoverOpen}
          color={heritageConfig.palette.accent}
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
