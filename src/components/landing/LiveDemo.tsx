'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generateTweetAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, Twitter } from 'lucide-react';
import { Section } from '../shared/Section';
import { useEffect, useRef, useState } from 'react';

const initialState = {
  message: '',
  errors: null,
  content: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      <Sparkles className="mr-2 h-5 w-5" />
      {pending ? 'Generating...' : 'Generate'}
    </Button>
  );
}

export default function LiveDemo() {
  const [state, formAction] = useActionState(generateTweetAction, initialState);
  const [displayedContent, setDisplayedContent] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.content) {
      setDisplayedContent('');
      let i = 0;
      const timer = setInterval(() => {
        setDisplayedContent(state.content.substring(0, i + 1));
        i++;
        if (i >= state.content.length) {
          clearInterval(timer);
        }
      }, 10);
      return () => clearInterval(timer);
    }
  }, [state.content]);

  const handleGenerateAnother = () => {
    formRef.current?.reset();
    setDisplayedContent('');
    // A bit of a hack to reset the form state, ideally we'd have a reset action.
    state.content = null; 
    state.errors = null;
    state.message = '';
  }


  return (
    <Section title="Try It Now" subtitle="Experience the power of AI content creation firsthand.">
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 md:p-8">
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="prompt">Content Prompt</Label>
                <Input
                  id="prompt"
                  name="prompt"
                  placeholder="e.g., Write a tweet about productivity"
                  required
                />
                {state.errors?.prompt && (
                  <p className="text-sm text-destructive">{state.errors.prompt}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="tone">Tone of Voice</Label>
                <Select name="tone" defaultValue="Professional">
                  <SelectTrigger id="tone">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                    <SelectItem value="Funny">Funny</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="text-center">
              <SubmitButton />
            </div>
          </form>

          {(displayedContent || state.errors?._form) && (
            <div className="mt-8">
              <div className="w-full h-px bg-border my-6" />
              <h3 className="text-center text-lg font-medium text-muted-foreground mb-4">Generated Result</h3>
              <Card className="bg-secondary/50 p-6 relative">
                 <Twitter className="absolute top-4 right-4 w-6 h-6 text-blue-400" />
                 {state.errors?._form ? (
                    <div className="text-destructive text-center">{state.errors._form}</div>
                 ) : (
                    <p className="whitespace-pre-wrap font-mono text-sm">
                      {displayedContent}
                    </p>
                 )}
              </Card>
              <div className="mt-6 flex justify-center gap-4">
                  <Button variant="outline" onClick={handleGenerateAnother}>Generate Another</Button>
                  <Button>Schedule This Post</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Section>
  );
}
