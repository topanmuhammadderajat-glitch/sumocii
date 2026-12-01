import { useState } from 'react';
import { Language, TEAM_TRANSLATIONS_EN, UI_COPY } from '../data/i18n';
import { TEAM_MEMBERS } from '../data/storeData';

interface TeamSectionProps {
  lang: Language;
}

export function TeamSection({ lang }: TeamSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(TEAM_MEMBERS[0].id);
  const t = UI_COPY[lang].team;

  const leadMember = TEAM_MEMBERS.find((member) => member.isLead) ?? TEAM_MEMBERS[0];
  const otherMembers = TEAM_MEMBERS.filter((member) => member.id !== leadMember.id);

  const leadTr = lang === 'en' ? TEAM_TRANSLATIONS_EN[leadMember.id] : undefined;
  const leadRole = leadTr?.role ?? leadMember.role;
  const leadBio = leadTr?.bio ?? leadMember.bio;
  const leadFav = leadTr?.favoriteMenu ?? leadMember.favoriteMenu;

  return (
    <section
      id="tim"
      className="bg-[#FBF0EA] py-16 transition-colors duration-300 dark:bg-[#14100E] sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#241C18]/12 pb-8 dark:border-[#FAF3E6]/12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535] dark:text-[#F07356]">
              {t.eyebrow}
            </p>
            <h2 className="font-display headline-tight mt-2 text-3xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-4xl">
              {t.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8] sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Grid 1 + 6 Seimbang */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Kartu Lead / Founder */}
          <button
            type="button"
            onClick={() => setSelectedId(leadMember.id)}
            className={`flex min-w-0 cursor-pointer flex-col justify-between rounded-3xl border p-7 text-left transition-transform duration-200 hover:-translate-y-1 lg:col-span-4 ${
              selectedId === leadMember.id
                ? 'border-[#241C18] bg-[#241C18] text-[#FDF4EF] dark:border-[#DCE35B] dark:bg-[#241C18]'
                : 'border-[#241C18]/15 bg-[#241C18] text-[#FDF4EF] dark:border-[#FAF3E6]/18 dark:bg-[#241C18]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-display flex h-16 w-16 items-center justify-center rounded-full bg-[#DCE35B] text-xl font-extrabold text-[#241C18]">
                  {leadMember.initials}
                </span>
                <span className="rounded-full border border-[#DCE35B]/40 px-3.5 py-1 text-xs font-bold text-[#DCE35B]">
                  {t.founderBadge}
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl font-extrabold leading-snug text-[#FDF4EF]">
                {leadMember.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#E85535] dark:text-[#F07356]">
                {leadRole}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#FDF4EF]/80">{leadBio}</p>
            </div>

            <div className="mt-8 border-t border-[#FDF4EF]/15 pt-4">
              <p className="text-xs text-[#FDF4EF]/65">{t.signatureLabel}</p>
              <p className="font-display mt-0.5 text-sm font-bold text-[#DCE35B]">{leadFav}</p>
            </div>
          </button>

          {/* Grid 6 Anggota Tim (3x2) */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {otherMembers.map((member, index) => {
              const isSelected = selectedId === member.id;
              const numberLabel = String(index + 2).padStart(2, '0');
              const tr = lang === 'en' ? TEAM_TRANSLATIONS_EN[member.id] : undefined;
              const role = tr?.role ?? member.role;
              const bio = tr?.bio ?? member.bio;
              const favoriteMenu = tr?.favoriteMenu ?? member.favoriteMenu;

              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedId(member.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-[#241C18] bg-[#DCE35B] text-[#241C18] dark:border-[#DCE35B] dark:bg-[#DCE35B] dark:text-[#241C18]'
                      : 'border-[#241C18]/12 bg-[#FDF4EF] text-[#241C18] hover:border-[#241C18]/40 dark:border-[#FAF3E6]/12 dark:bg-[#221A16] dark:text-[#FAF3E6] dark:hover:border-[#DCE35B]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-display flex h-12 w-12 items-center justify-center rounded-full text-sm font-extrabold ${
                          isSelected
                            ? 'bg-[#241C18] text-[#DCE35B]'
                            : 'bg-[#F8E6DD] text-[#241C18] dark:bg-[#14100E] dark:text-[#FAF3E6]'
                        }`}
                      >
                        {member.initials}
                      </span>
                      <span
                        className={`font-display text-xs font-extrabold tabular-nums ${
                          isSelected ? 'text-[#241C18]' : 'text-[#5C4E47] dark:text-[#CFC3B8]'
                        }`}
                      >
                        {numberLabel}
                      </span>
                    </div>

                    <h3
                      className={`font-display mt-4 text-lg font-extrabold leading-snug ${
                        isSelected ? 'text-[#241C18]' : 'text-[#241C18] dark:text-[#FAF3E6]'
                      }`}
                    >
                      {member.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-bold ${
                        isSelected ? 'text-[#241C18]/80' : 'text-[#E85535] dark:text-[#F07356]'
                      }`}
                    >
                      {role}
                    </p>
                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isSelected ? 'text-[#241C18]/85' : 'text-[#5C4E47] dark:text-[#CFC3B8]'
                      }`}
                    >
                      {bio}
                    </p>
                  </div>

                  <div
                    className={`mt-5 border-t pt-3 ${
                      isSelected
                        ? 'border-[#241C18]/20'
                        : 'border-[#241C18]/10 dark:border-[#FAF3E6]/10'
                    }`}
                  >
                    <p
                      className={`text-[11px] ${
                        isSelected ? 'text-[#241C18]/75' : 'text-[#5C4E47] dark:text-[#CFC3B8]'
                      }`}
                    >
                      {t.favoriteLabel}{' '}
                      <span
                        className={`font-bold ${
                          isSelected ? 'text-[#241C18]' : 'text-[#241C18] dark:text-[#FAF3E6]'
                        }`}
                      >
                        {favoriteMenu}
                      </span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
