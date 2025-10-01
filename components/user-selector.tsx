"use client";

import { useState } from 'react';
import { User, fakeUsers } from '@/lib/auth';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface UserSelectorProps {
  currentUser: User;
  onUserChange: (user: User) => void;
}

export function UserSelector({ currentUser, onUserChange }: UserSelectorProps) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-white rounded-lg border">
      <div className="flex items-center space-x-3">
        <Avatar>
          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.name}`} />
          <AvatarFallback>{currentUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{currentUser.name}</p>
          <p className="text-sm text-muted-foreground">{currentUser.flat || 'Security'}</p>
        </div>
        <Badge variant="outline" className="capitalize">
          {currentUser.role}
        </Badge>
      </div>
      
      <div className="flex-1">
        <Select
          value={currentUser.id}
          onValueChange={(userId) => {
            const user = fakeUsers.find(u => u.id === userId);
            if (user) onUserChange(user);
          }}
        >
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Switch User" />
          </SelectTrigger>
          <SelectContent>
            {fakeUsers.map((user) => (
              <SelectItem key={user.id} value={user.id}>
                <div className="flex items-center space-x-2">
                  <span>{user.name}</span>
                  <Badge variant="outline" className="text-xs capitalize">
                    {user.role}
                  </Badge>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}