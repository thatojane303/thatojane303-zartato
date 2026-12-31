'use client'

// Primer's Octicon components are plain functions, so they cannot cross the
// server-to-client boundary as props or children. Re-exporting them from a
// client module turns each icon into a client reference that server components
// can safely render inside Primer's client components.
export {
  AlertIcon,
  ArrowRightIcon,
  BeakerIcon,
  BookIcon,
  CheckIcon,
  ClockIcon,
  CodeIcon,
  GlobeIcon,
  GraphIcon,
  KeyIcon,
  LightBulbIcon,
  LocationIcon,
  LockIcon,
  MailIcon,
  MilestoneIcon,
  MortarBoardIcon,
  PeopleIcon,
  PersonAddIcon,
  PersonIcon,
  ShieldCheckIcon,
  SignOutIcon,
  TrashIcon,
} from '@primer/octicons-react'
