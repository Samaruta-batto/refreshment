"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import React, {useEffect} from "react";

import { submitInquiry } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const inquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().optional(),
  city: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type FormData = z.infer<typeof inquirySchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Submitting..." : "Enquire Now"}
    </Button>
  );
}

export function ContactForm() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(submitInquiry, { message: null, errors: {} });
  const form = useForm<FormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      message: "",
    },
  });

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: "Success!",
        description: state.message,
      });
      form.reset();
    } else if (state.message && state.errors) {
      // You could optionally show an error toast here
    }
  }, [state, toast, form]);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Input id="name" name="name" placeholder="Name *" required />
          {state.errors?.name && <p className="text-xs text-destructive">{state.errors.name[0]}</p>}
        </div>
        <div className="space-y-1">
          <Input id="email" name="email" type="email" placeholder="Email *" required />
          {state.errors?.email && <p className="text-xs text-destructive">{state.errors.email[0]}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Input id="phone" name="phone" placeholder="Phone" />
           {state.errors?.phone && <p className="text-xs text-destructive">{state.errors.phone[0]}</p>}
        </div>
        <div className="space-y-1">
          <Input id="city" name="city" placeholder="City" />
           {state.errors?.city && <p className="text-xs text-destructive">{state.errors.city[0]}</p>}
        </div>
      </div>
      <div className="space-y-1">
        <Textarea id="message" name="message" placeholder="Message *" required />
        {state.errors?.message && <p className="text-xs text-destructive">{state.errors.message[0]}</p>}
      </div>
      <SubmitButton />
       {state.message && state.errors && (
         <Alert variant="destructive" className="mt-4">
           <Terminal className="h-4 w-4" />
           <AlertTitle>Heads up!</AlertTitle>
           <AlertDescription>
             {state.message}
           </AlertDescription>
         </Alert>
       )}
    </form>
  );
}
