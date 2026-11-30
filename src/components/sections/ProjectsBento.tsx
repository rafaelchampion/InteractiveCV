'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { projectsData } from '@/data/projects';
import { getAssetPath } from '@/utils/assets';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Heading, Text } from '@/components/ui/Typography';
import { Badge } from '@/components/ui/Badge';
import {
  FaCopy,
  FaCheck,
  FaGithub,
  FaBoxOpen,
  FaDownload,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';

export const ProjectsBento: React.FC = () => {
  const { t } = useLanguage();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, command: string) => {
    navigator.clipboard.writeText(command).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    });
  };

  return (
    <Section id="projects">
      <SectionHeader
        title={t('projects_title')}
        badgeText="Open Source"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projectsData.map((project) => {
          const isCopied = copiedId === project.id;

          return (
            <Card key={project.id} variant="default" className="p-0 overflow-hidden flex flex-col h-full">
              {/* Banner Header Image */}
              <div
                className={`w-full h-48 sm:h-52 relative overflow-hidden border-b border-subtle ${
                  project.bannerFit === 'contain' ? 'bg-[#1C1C20] flex items-center justify-center p-2' : 'bg-bg-elevated'
                }`}
              >
                <img
                  src={getAssetPath(project.bannerSrc)}
                  alt={project.bannerAlt}
                  className={
                    project.bannerFit === 'contain'
                      ? 'h-full w-auto object-contain rounded-lg shadow-md'
                      : 'w-full h-full object-cover object-top'
                  }
                />
              </div>

              {/* Bento Card Body */}
              <div className="p-6 flex flex-col flex-1">
                {/* Identity Row */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={getAssetPath(project.logoSrc)}
                    alt={project.logoAlt}
                    className="w-12 h-12 rounded-2xl p-1 bg-bg-elevated object-contain shadow-sm border border-subtle shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Heading level={3} className="text-xl">
                        {project.title}
                      </Heading>
                      {project.badgeVersion && (
                        <Badge variant="accent">{project.badgeVersion}</Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <Badge variant="subtle">{t(project.licenseKey)}</Badge>
                      {project.stackTags.map((tag) => (
                        <Badge key={tag} variant="subtle">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <Text variant="body" className="mb-5 text-sm leading-relaxed">
                  {t(project.descriptionKey)}
                </Text>

                {/* Optional CLI Install Box (Utilbox) */}
                {project.installCommand && (
                  <div className="flex items-center justify-between gap-2 p-3 mb-5 rounded-xl bg-bg-elevated/80 border border-subtle font-mono text-xs text-text-primary">
                    <code className="truncate">{project.installCommand}</code>
                    <button
                      onClick={() => handleCopy(project.id, project.installCommand!)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-sans font-semibold transition-all shrink-0 ${
                        isCopied
                          ? 'bg-status-success text-white'
                          : 'bg-bg-surface hover:bg-bg-surface/80 text-text-secondary hover:text-text-primary border border-subtle'
                      }`}
                    >
                      {isCopied ? <FaCheck className="w-3 h-3" /> : <FaCopy className="w-3 h-3" />}
                      <span>{isCopied ? t('copied_label') : t('copy_install_command')}</span>
                    </button>
                  </div>
                )}

                {/* Action Links */}
                <div className="flex flex-wrap gap-2.5 mt-auto pt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-bg-elevated hover:bg-bg-surface text-text-primary border border-subtle hover:border-focus transition-all shadow-sm"
                  >
                    <FaGithub className="w-3.5 h-3.5 text-accent-primary" />
                    <span>{t('view_github')}</span>
                    <FaArrowUpRightFromSquare className="w-2.5 h-2.5 text-text-tertiary" />
                  </a>

                  {project.secondaryLink && (
                    <a
                      href={project.secondaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-xl bg-bg-elevated hover:bg-bg-surface text-text-primary border border-subtle hover:border-focus transition-all shadow-sm"
                    >
                      {project.secondaryLink.icon === 'nuget' ? (
                        <FaBoxOpen className="w-3.5 h-3.5 text-accent-primary" />
                      ) : (
                        <FaDownload className="w-3.5 h-3.5 text-accent-primary" />
                      )}
                      <span>{t(project.secondaryLink.labelKey)}</span>
                      <FaArrowUpRightFromSquare className="w-2.5 h-2.5 text-text-tertiary" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
};
