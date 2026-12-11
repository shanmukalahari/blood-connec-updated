import type { Metadata } from 'next'
import { RegisterForm } from '@/components/auth-forms'
export const metadata: Metadata = { title: 'Register | BloodConnect' }
export default function RegisterPage() { return <RegisterForm /> }
