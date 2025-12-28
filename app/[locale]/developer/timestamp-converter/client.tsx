'use client';

import { useState, useEffect } from 'react';
import { Clock, Calendar, Copy } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/creator-studio/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { format, fromUnixTime, getUnixTime, isValid } from 'date-fns';
import { toast } from 'sonner';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function TimestampConverterClient() {
  // Use lazy initialization for client-side only state to avoid hydration mismatch
  const [now, setNow] = useState<number>(() => Date.now());
  const [unixInput, setUnixInput] = useState<string>(() => Math.floor(Date.now() / 1000).toString());
  const [dateInput, setDateInput] = useState<string>(() => format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"));

  useEffect(() => {
    // Set initial custom values on mount
    // The initial state is now set using lazy initialization, so these are no longer needed here
    // const currentTime = Date.now();
    // setNow(currentTime);
    // setUnixInput(Math.floor(currentTime / 1000).toString());
    // setDateInput(format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"));

    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const calculateDateFromUnix = (input: string) => {
    const timestamp = parseInt(input);
    if (isNaN(timestamp)) return null;

    // Auto-detect seconds vs milliseconds
    // If timestamp is roughly > year 3000 in seconds, assume milliseconds
    const date = timestamp > 100000000000 ? new Date(timestamp) : fromUnixTime(timestamp);

    return isValid(date) ? date : null;
  };

  const calculatedDate = calculateDateFromUnix(unixInput);
  const calculatedUnix = isValid(new Date(dateInput)) ? getUnixTime(new Date(dateInput)) : null;

  return (
    <ToolLayout
      title="Timestamp Converter"
      description="Convert Unix timestamps to human-readable dates and vice versa instantly."
      icon={Clock}
      iconBgColor="bg-linear-to-br from-cyan-500 to-blue-500"
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Current Time Card */}
        <motion.div variants={item}>
          <Card className="bg-linear-to-r from-cyan-500/10 to-blue-500/10 border-cyan-200 dark:border-cyan-800">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                <div>
                  <h3 className="text-lg font-semibold text-cyan-900 dark:text-cyan-100 mb-1">Current Unix Timestamp</h3>
                  <p className="text-sm text-cyan-700 dark:text-cyan-300">Updates automatically every second</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-3xl md:text-4xl font-mono font-bold text-cyan-600 dark:text-cyan-400 tabular-nums">
                    {Math.floor(now / 1000)}
                  </div>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-10 w-10 shrink-0 border-cyan-200 hover:bg-cyan-100 dark:border-cyan-800 dark:hover:bg-cyan-900"
                    onClick={() => copyToClipboard(Math.floor(now / 1000).toString())}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Converter */}
          <motion.div variants={item} className="space-y-6">
            <Card className="border-2 shadow-sm">
              <CardHeader>
                <CardTitle>Converter</CardTitle>
                <CardDescription>Bidirectional conversion for any date</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="unix" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="unix">Unix → Date</TabsTrigger>
                    <TabsTrigger value="date">Date → Unix</TabsTrigger>
                  </TabsList>

                  <TabsContent value="unix" className="space-y-4">
                    <div className="space-y-2">
                      <Label>Unix Timestamp</Label>
                      <div className="flex gap-2">
                        <Input
                          value={unixInput}
                          onChange={(e) => setUnixInput(e.target.value)}
                          placeholder="e.g. 1672531200"
                          className="font-mono"
                        />
                        <Button variant="outline" onClick={() => setUnixInput(Math.floor(Date.now() / 1000).toString())}>
                          Now
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">Supports both seconds and milliseconds</p>
                    </div>

                    <div className="rounded-lg bg-muted p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">GMT / UTC</span>
                        <span className="font-mono font-medium">
                          {calculatedDate ? format(calculatedDate, "yyyy-MM-dd HH:mm:ss") + " UTC" : "Invalid Timestamp"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center bg-background rounded p-2">
                        <span className="text-sm text-muted-foreground">Your Time Zone</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-medium">
                            {calculatedDate ? calculatedDate.toLocaleString() : "Invalid Timestamp"}
                          </span>
                          {calculatedDate && (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={() => copyToClipboard(calculatedDate.toLocaleString())}
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Relative</span>
                        <span className="font-mono text-sm">
                          {calculatedDate ? format(calculatedDate, "PPP p") : "-"}
                        </span>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="date" className="space-y-4">
                    <div className="space-y-2">
                      <Label>Date & Time</Label>
                      <div className="flex gap-2">
                        <Input
                          type="datetime-local"
                          value={dateInput}
                          onChange={(e) => setDateInput(e.target.value)}
                          step="1"
                        />
                        <Button variant="outline" onClick={() => setDateInput(format(new Date(), "yyyy-MM-dd'T'HH:mm:ss"))}>
                          Now
                        </Button>
                      </div>
                    </div>

                    <div className="rounded-lg bg-muted p-4 space-y-3">
                      <div className="flex justify-between items-center bg-background rounded p-2">
                        <span className="text-sm text-muted-foreground">Unix Timestamp (Seconds)</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-medium text-lg text-primary">
                            {calculatedUnix !== null ? calculatedUnix : "Invalid Date"}
                          </span>
                          {calculatedUnix !== null && (
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={() => copyToClipboard(calculatedUnix.toString())}
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Milliseconds</span>
                        <span className="font-mono font-medium">
                          {calculatedUnix !== null ? calculatedUnix * 1000 : "-"}
                        </span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-4">
              <Card className="bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">1 Hour Ago</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-xl font-mono font-bold">{Math.floor(now / 1000) - 3600}</div>
                  <div className="text-xs text-muted-foreground mt-1">{format(now - 3600000, "HH:mm:ss")}</div>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">1 Day Ago</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-xl font-mono font-bold">{Math.floor(now / 1000) - 86400}</div>
                  <div className="text-xs text-muted-foreground mt-1">{format(now - 86400000, "MMM dd")}</div>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Cheatsheet Section */}
          <motion.div variants={item}>
            <Card className="h-full border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-indigo-500" />
                  Format Cheatsheet
                </CardTitle>
                <CardDescription>Common date formatting patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 gap-2 pb-2 border-b font-medium text-muted-foreground">
                    <div>Format</div>
                    <div>Example</div>
                  </div>
                  {[
                    { fmt: 'yyyy-MM-dd', ex: format(now, 'yyyy-MM-dd') },
                    { fmt: 'dd/MM/yyyy', ex: format(now, 'dd/MM/yyyy') },
                    { fmt: 'MM.dd.yyyy', ex: format(now, 'MM.dd.yyyy') },
                    { fmt: 'HH:mm:ss', ex: format(now, 'HH:mm:ss') },
                    { fmt: 'hh:mm a', ex: format(now, 'hh:mm a') },
                    { fmt: 'EEE, MMM dd', ex: format(now, 'EEE, MMM dd') },
                    { fmt: 'PPP', ex: format(now, 'PPP') },
                    { fmt: 'ISO 8601', ex: format(now, "yyyy-MM-dd'T'HH:mm:ss") },
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2 font-mono">
                      <div className="text-purple-600 dark:text-purple-400">{row.fmt}</div>
                      <div className="text-muted-foreground">{row.ex}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Real-time Unix Clock",
              "Bidirectional Conversion",
              "Auto-detect Milliseconds",
              "Local & UTC support",
              "Common Format Reference",
              "Quick Copy & Paste"
            ]}
          />

          <Card className="border shadow-md bg-linear-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30">
            <CardHeader>
              <CardTitle className="text-lg">Did you know?</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>Unix time started on <strong>Jan 1, 1970</strong> (UTC).</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>The &quot;Year 2038 problem&quot; affects 32-bit systems when timestamps exceed their max value.</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>Most modern web systems use <strong>Milliseconds</strong> (13 digits) instead of just Seconds (10 digits).</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </ToolLayout>
  );
}
