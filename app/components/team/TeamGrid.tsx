"use client";

import Image from "next/image";
import clsx from "clsx";
import { TEAM_AVATARS, TEAM_SKILLS } from "@/app/lib/constants";
import Card from "@/app/components/ui/Card";
import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";

interface Member {
  name: string;
  role: string;
  philosophy: string;
}

interface Props {
  dict: {
    title: string;
    subtitle: string;
    members: Member[];
  };
}

function TeamCard({
  member,
  avatar,
  skills,
}: {
  member: Member;
  avatar: string;
  skills: string[];
}) {
  return (
    <Card className="p-5 md:p-6">
      {/* Avatar */}
      <div className="relative w-full h-[360px] overflow-hidden rounded-[16px] mb-5 bg-[#0F0F10]">
        <Image
          src={avatar}
          alt={member.name}
          fill
          className={clsx(
            "object-cover grayscale group-hover:grayscale-0 transition-all duration-300",
          )}
        />
      </div>

      {/* Name + Role */}
      <h3 className="text-[17px] font-semibold text-white">{member.name}</h3>
      <p className="text-[14px] text-[#CFCFD2] mt-1">{member.role}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mt-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="text-[12px] px-2 py-1 rounded-full bg-[#0B0B0C] border border-[#1A1A1D] text-[#8A8A92]"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Philosophy */}
      <p className="text-[13px] text-[#8A8A92] mt-4 leading-relaxed">
        {member.philosophy}
      </p>
    </Card>
  );
}

export default function TeamGrid({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-20 md:py-28">
      <Container>
        {/* HEADER */}
        <SectionHeader
          title={dict.title}
          subtitle={dict.subtitle}
          centered
          className="mb-12"
        />

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.members.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              avatar={TEAM_AVATARS[i]}
              skills={TEAM_SKILLS[i]}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
