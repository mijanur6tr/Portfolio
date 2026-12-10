import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { Reveal, StaggerContainer, StaggerItem } from '@/components/ui/MotionPrimitives';

export const EducationSection = () => {
  const educationTimeline = [
    {
      period: '2023 — Present',
      degree: 'B.Sc. in Engineering',
      institution: 'Khulna University of Engineering & Technology (KUET)',
      department: 'Industrial Engineering & Management (IEM)',
      detail: 'Systems engineering, software development, data modeling, and process optimization.',
    },
    {
      period: '2021 — 2023',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Meherpur Govt. College',
      department: 'Science • GPA 5.00 / 5.00',
      detail: 'Advanced Mathematics, Physics, Chemistry, and Information Technology.',
    },

  ];

  const leadershipRoles = [
    {
      role: 'Junior Executive — Web & Events',
      org: 'Spectrum KUET — Professional Skill Development Club',
      period: 'Oct 2025 — Present',
      description: 'Orchestrated technical workshops, case competitions, and developed the official club web platform.',
    },
    {
      role: 'Junior Executive — Tech Operations',
      org: 'HACK KUET — Technology & Programming Club',
      period: 'Oct 2025 — Present',
      description: 'Coordinated campus hackathons, collaborative coding sessions, and developer initiatives.',
    },
  ];

  return (
    <section className="bg-[#fbfbfd] py-12 sm:py-16 md:py-20 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="mb-8 sm:mb-12 pb-5 border-b border-neutral-200">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-950">
            Education & Co-Curricular Initiatives
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Education Timeline */}
          <div>
            <Reveal className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-900">
                Academic Background
              </h3>
            </Reveal>

            <StaggerContainer className="space-y-4" stagger={0.07}>
              {educationTimeline.map((item, index) => (
                <StaggerItem key={index}>
                  <div className="p-5 rounded-xl bg-white border border-neutral-200 hover:border-neutral-400 hover:-translate-y-0.5 transition-all corner-crosshair">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-neutral-900">{item.degree}</h4>
                    <p className="text-xs font-medium text-neutral-700 mt-0.5">{item.institution}</p>
                    <p className="text-xs text-neutral-500 font-mono mt-0.5">{item.department}</p>
                    <p className="text-xs text-neutral-600 mt-2.5 pt-2.5 border-t border-neutral-100 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Co-Curricular & Club Leadership */}
          <div>
            <Reveal className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-emerald-600" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-900">
                Campus Leadership & Organizations
              </h3>
            </Reveal>

            <StaggerContainer className="space-y-4" stagger={0.07}>
              {leadershipRoles.map((item, index) => (
                <StaggerItem key={index}>
                  <div className="p-5 rounded-xl bg-white border border-neutral-200 hover:border-neutral-400 hover:-translate-y-0.5 transition-all corner-crosshair">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono font-semibold text-neutral-700 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-neutral-900">{item.role}</h4>
                    <p className="text-xs text-emerald-700 font-medium mt-0.5">{item.org}</p>
                    <p className="text-xs text-neutral-600 mt-2.5 pt-2.5 border-t border-neutral-100 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
