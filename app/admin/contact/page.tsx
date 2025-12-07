"use client";

import { useAdminContacts } from "@/hooks/use-admin";
import { format } from "date-fns";
import PageLoader from "@/components/ui/page-loader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Clock, CheckCircle2, XCircle } from "lucide-react";

export default function AdminContactsPage() {
  const { data: contacts, isLoading, error } = useAdminContacts();

  if (isLoading) return <PageLoader />;

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        Failed to load messages. Please try again later.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Messages</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Inbox ({contacts?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {contacts?.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No messages found.
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead className="w-[100px]">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts?.map((contact: any) => (
                    <TableRow key={contact.id}>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          {format(new Date(contact.created_at), "MMM d, yyyy HH:mm")}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{contact.name}</div>
                        <div className="text-xs text-muted-foreground">{contact.email}</div>
                      </TableCell>
                      <TableCell className="font-medium">{contact.subject}</TableCell>
                      <TableCell className="max-w-md truncate" title={contact.message}>
                        {contact.message}
                      </TableCell>
                      <TableCell>
                        {contact.read ? (
                          <div className="flex items-center text-green-600 text-xs font-medium">
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            Read
                          </div>
                        ) : (
                          <div className="flex items-center text-blue-600 text-xs font-medium">
                            <div className="mr-2 h-2 w-2 rounded-full bg-blue-600" />
                            New
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
