"use client";

import { useAdminMessages } from "@/hooks/use-admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash, CheckCircle, XCircle, Mail, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

export default function MessagesPage() {
  const { messages, isLoading, markAsRead, deleteMessage } = useAdminMessages();
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  if (isLoading) {
    return <div>Loading messages...</div>;
  }

  const handleReadToggle = async (id: string, currentStatus: boolean, e: React.MouseEvent) => {
    e.stopPropagation();
    await markAsRead({ id, is_read: !currentStatus });
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this message?")) {
      await deleteMessage(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
          <CardDescription>
            Manage contact form submissions ({messages.length} total)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead>From</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No messages found.
                  </TableCell>
                </TableRow>
              ) : (
                messages.map((msg: any) => (
                  <Dialog key={msg.id}>
                    <DialogTrigger asChild>
                      <TableRow
                        className={`cursor-pointer ${!msg.is_read ? "bg-muted/50 font-medium" : ""}`}
                        onClick={() => {
                          setSelectedMessage(msg);
                          if (!msg.is_read) {
                            markAsRead({ id: msg.id, is_read: true });
                          }
                        }}
                      >
                        <TableCell>
                          {msg.is_read ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700 hover:bg-green-50 border-green-200">Read</Badge>
                          ) : (
                            <Badge variant="default">New</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{msg.name}</span>
                            <span className="text-xs text-muted-foreground">{msg.email}</span>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-[300px] truncate">
                          {msg.subject || "(No Subject)"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Clock className="mr-1 h-3 w-3" />
                            {formatDistanceToNow(new Date(msg.created_at), { addSuffix: true })}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => handleReadToggle(msg.id, msg.is_read, e)}
                              title={msg.is_read ? "Mark as unread" : "Mark as read"}
                            >
                              {msg.is_read ? (
                                <XCircle className="h-4 w-4 text-muted-foreground" />
                              ) : (
                                <CheckCircle className="h-4 w-4 text-primary" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={(e) => handleDelete(msg.id, e)}
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>{msg.subject || "(No Subject)"}</DialogTitle>
                        <DialogDescription className="flex items-center gap-2 mt-2">
                          <Mail className="h-4 w-4" />
                          {msg.name} &lt;{msg.email}&gt;
                          <span className="mx-2">•</span>
                          {new Date(msg.created_at).toLocaleString()}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="mt-4 p-4 bg-muted/30 rounded-md whitespace-pre-wrap text-sm leading-relaxed">
                        {msg.message}
                      </div>
                      <div className="flex justify-end mt-4">
                        <Button variant="outline" asChild>
                          <a href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}>Reply via Email</a>
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
