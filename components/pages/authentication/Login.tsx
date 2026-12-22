"use client";
import Logo from '@/components/Logo'
import ThemeToggle from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner';
import { toast, useToastManager } from '@/components/ui/toast';
import { LoginInput, LoginSchema } from '@/lib/schema/login.schema';
import { createClient } from '@/utils/supabase/client';
import { LoaderIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { SubmitEvent, useState } from 'react'
import z from 'zod';

export default function Login() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

async function signIn(values: LoginInput) {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword(values);
    if (error) {
      toast.add({
        type: "error",
        description:
          error.code === "invalid_credentials"
            ? "Incorrect email or password."
            : "Something went wrong. Please try again.",
      });
    return; 
  }
}


  const handleSubmit = async(e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
      const form = e.currentTarget;
      const formData = new FormData(form);
      const parsedResult = LoginSchema.safeParse(Object.fromEntries(formData));

      if (!parsedResult.success){
        toast.add({
          type: "error",
          description: parsedResult.error.issues[0].message,
        })
        return;
      }
      
    setIsLoading(true);
    try{
      await toast.promise(signIn(parsedResult.data), {
        loading: "Signing in...",
        success: "Signed in!",
        error: "Could not log in"
      });

      form.reset();
      router.replace("/dashboard");
      router.refresh();
      setIsLoading(false);
    } catch( error ){
      console.error("Failed to submit form: ", error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className='relative'>
      <div className='absolute w-full p-3'>
        <div className='flex justify-between items-center'>
        <Logo/>
        <ThemeToggle/>
        </div>
      </div>
    <div className='flex justify-center items-center h-svh'>
      <Card className='w-full max-w-sm'>
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Welcome back to Talaan!</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor='email'>Email</FieldLabel>
                <Input id="email" name="email" placeholder='johndoe@gmail.com' />
              </Field>

              <Field>
                <FieldLabel htmlFor='password'>Password</FieldLabel>
                <Input type='password' name="password" id="password" placeholder='Enter your password' />
              </Field>
              <Button type='submit' className="cursor-pointer" disabled={isLoading}>
                Sign in
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
    </div>
  )
}
