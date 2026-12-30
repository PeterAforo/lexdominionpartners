'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { GSAPTextReveal } from '@/components/animations/GSAPWrapper'
import { MotionDiv } from '@/components/animations/MotionWrapper'
import { ArrowLeft, Mail, Phone, Award, BookOpen, Globe, Scale } from 'lucide-react'
import { staffProfiles } from '@/lib/team-profiles'

interface TeamMemberDetail {
  id: string
  name: string
  slug: string
  title: string
  email?: string | null
  phone?: string | null
  bio?: string | null
  image?: string | null
  specialty?: string | null
  education?: string | null
  barAdmissions?: string | null
  languages?: string | null
  services?: { service: { title: string; slug: string } }[]
}

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 3).toUpperCase()
}

function splitField(value?: string | null): string[] {
  if (!value) return []
  return value.split('|').map((s) => s.trim()).filter(Boolean)
}

export default function TeamMemberPage() {
  const params = useParams()
  const slug = params.slug as string
  const [member, setMember] = useState<TeamMemberDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`/api/team/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('not found')
        return res.json()
      })
      .then((data) => setMember(data))
      .catch(() => {
        const fb = staffProfiles.find((p) => p.slug === slug)
        if (fb) {
          setMember(fb as TeamMemberDetail)
        } else {
          setNotFound(true)
        }
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return <div className="flex justify-center items-center min-h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-gold-400 border-t-transparent rounded-full" /></div>
  }

  if (notFound || !member) {
    return <div className="section-padding text-center"><h1 className="text-3xl font-heading font-bold text-navy-800">Attorney Not Found</h1><Link href="/team" className="btn-primary mt-6 inline-block">View All Attorneys</Link></div>
  }

  const education = splitField(member.education)
  const barAdmissions = splitField(member.barAdmissions)
  const languages = splitField(member.languages)
  const bioParagraphs = (member.bio || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
  const practiceAreas = member.services?.map((s) => s.service).filter(Boolean) || []

  return (
    <>
      <section className="relative py-24 bg-navy-800">
        <div className="container-custom relative z-10">
          <Link href="/team" className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors mb-8"><ArrowLeft size={18} /> Back to Team</Link>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="aspect-[3/4] bg-navy-700 rounded-sm overflow-hidden relative">
              {member.image ? (
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-heading font-bold text-gold-400/30">{initials(member.name)}</span>
                </div>
              )}
            </div>
            <div className="lg:col-span-2">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold-400 font-medium mb-2">{member.title}</motion.p>
              <GSAPTextReveal text={member.name} tag="h1" className="text-4xl md:text-5xl font-bold text-white mb-2" />
              {member.specialty && <p className="text-white/60 text-lg mb-6">{member.specialty}</p>}
              <div className="flex flex-wrap gap-4 mb-8">
                {member.email && <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-gold-400 hover:text-gold-300"><Mail size={18} />{member.email}</a>}
                {member.phone && <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-gold-400 hover:text-gold-300"><Phone size={18} />{member.phone}</a>}
              </div>
              <div className="space-y-4">
                {bioParagraphs.map((p, i) => <p key={i} className="text-white/80 leading-relaxed">{p}</p>)}
              </div>
              {practiceAreas.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center gap-2 mb-3"><Scale size={18} className="text-gold-400" /><h3 className="text-white font-heading font-semibold">Practice Areas</h3></div>
                  <div className="flex flex-wrap gap-2">
                    {practiceAreas.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="px-3 py-1.5 border border-gold-400/40 text-gold-300 text-sm rounded-sm hover:bg-gold-400 hover:text-navy-800 transition-colors">{s.title}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-8">
          {education.length > 0 && (
            <MotionDiv><div className="p-6 bg-gray-50 rounded-sm"><div className="flex items-center gap-3 mb-4"><BookOpen size={24} className="text-gold-500" /><h3 className="font-heading font-semibold text-navy-800 text-lg">Education</h3></div><ul className="space-y-2">{education.map((e, i) => <li key={i} className="text-gray-600 text-sm">{e}</li>)}</ul></div></MotionDiv>
          )}
          {barAdmissions.length > 0 && (
            <MotionDiv delay={0.1}><div className="p-6 bg-gray-50 rounded-sm"><div className="flex items-center gap-3 mb-4"><Award size={24} className="text-gold-500" /><h3 className="font-heading font-semibold text-navy-800 text-lg">Bar Admissions</h3></div><ul className="space-y-2">{barAdmissions.map((b, i) => <li key={i} className="text-gray-600 text-sm">{b}</li>)}</ul></div></MotionDiv>
          )}
          {languages.length > 0 && (
            <MotionDiv delay={0.2}><div className="p-6 bg-gray-50 rounded-sm"><div className="flex items-center gap-3 mb-4"><Globe size={24} className="text-gold-500" /><h3 className="font-heading font-semibold text-navy-800 text-lg">Languages</h3></div><ul className="space-y-2">{languages.map((l, i) => <li key={i} className="text-gray-600 text-sm">{l}</li>)}</ul></div></MotionDiv>
          )}
        </div>
      </section>
    </>
  )
}
