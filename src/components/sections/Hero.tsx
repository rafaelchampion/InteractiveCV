'use client';

import React, { useState, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getAssetPath } from '@/utils/assets';
import { Badge } from '@/components/ui/Badge';
import { Heading, Text } from '@/components/ui/Typography';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaLocationDot } from 'react-icons/fa6';
import { Section } from '../ui/Section';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div className="flex gap-6 items-start mt-40">
      {/* Profile Picture with animated border glow */}
      <div className="flex relative w-24 h-24 rounded-full p-[3px] bg-gradient-to-br from-accent-primary via-accent-highlight to-accent-secondary shadow-lg shadow-accent-glow">
        <img
          src={getAssetPath('/img/photo.webp')}
          alt="Foto de perfil de Rafael Comunhão Ferreira"
          className="w-full h-full object-cover rounded-full"
        />
      </div>
      <div className="flex flex-col gap-1">
        {/* <Badge variant="accent" className="text-xs sm:text-sm px-4 py-1 self-start">
              {t('role_3')}
            </Badge> */}
        {/* Name & Title */}
        <Heading level={1}>
          Rafael Comunhão Ferreira
        </Heading>
        {/* Roles */}
        <Text variant="muted">
          {t('role_1')} - {t('role_2')}
        </Text>
        {/* Social Links */}
        <div className="flex items-center gap-3 mt-1">
          <a
            href="https://www.linkedin.com/in/rafael-ferreira93"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-bg-elevated border border-subtle text-text-secondary hover:text-accent-primary hover:border-focus hover:bg-bg-surface transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm"
          >
            <FaLinkedinIn className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/rafaelchampion"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-bg-elevated border border-subtle text-text-secondary hover:text-accent-primary hover:border-focus hover:bg-bg-surface transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm"
          >
            <FaGithub className="w-4 h-4" />
          </a>

          <a
            href="mailto:rafael_comunhao@hotmail.com"
            aria-label="Email"
            title="Email"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-bg-elevated border border-subtle text-text-secondary hover:text-accent-primary hover:border-focus hover:bg-bg-surface transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm"
          >
            <FaEnvelope className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
