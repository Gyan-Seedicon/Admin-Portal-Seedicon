import React, { useState } from 'react';
import { EventUser, UserHostedEvent, UserRegisteredEvent } from '../types';
import { ChevronLeftIcon, PhoneIcon, CalendarIcon } from './Icons';
import { ALEX_RIVERA_HOSTED_EVENTS, ALEX_RIVERA_REGISTERED_EVENTS } from '../constants';

interface EventUserProfileProps {
  user: EventUser;
  onBack: () => void;
}

export const EventUserProfile: React.FC<EventUserProfileProps> = ({ user, onBack }) => {
  const memberSince = new Date(user.joinedOn).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const [activeTab, setActiveTab] = useState<'hosted' | 'registered'>('hosted');
  const [sortConfig, setSortConfig] = useState<{ key: keyof UserHostedEvent; direction: 'ascending' | 'descending' } | null>(null);

  const requestSort = (key: keyof UserHostedEvent) => {
      let direction: 'ascending' | 'descending' = 'ascending';
      if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
          direction = 'descending';
      }
      setSortConfig({ key, direction });
  };

  const sortedEvents = React.useMemo(() => {
      let sortableItems = [...ALEX_RIVERA_HOSTED_EVENTS];
      if (sortConfig !== null) {
          sortableItems.sort((a, b) => {
              const aValue = a[sortConfig.key];
              const bValue = b[sortConfig.key];
              if (aValue < bValue) {
                  return sortConfig.direction === 'ascending' ? -1 : 1;
              }
              if (aValue > bValue) {
                  return sortConfig.direction === 'ascending' ? 1 : -1;
              }
              return 0;
          });
      }
      return sortableItems;
  }, [sortConfig]);

  const TableHeader = ({ column, label, align = 'left' }: { column: keyof UserHostedEvent, label: string, align?: 'left' | 'right' }) => (
      <th 
          className={`px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground cursor-pointer hover:bg-muted/70 dark:hover:bg-dark-muted/70 transition-colors select-none ${align === 'right' ? 'text-right' : 'text-left'}`}
          onClick={() => requestSort(column)}
      >
          <div className={`flex items-center gap-1 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
              {label}
              <div className="flex flex-col">
                  <svg className={`w-2 h-2 ${sortConfig?.key === column && sortConfig.direction === 'ascending' ? 'text-primary dark:text-dark-primary' : 'text-gray-400 dark:text-gray-600'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M24 22h-24l12-20z"/></svg>
                  <svg className={`w-2 h-2 ${sortConfig?.key === column && sortConfig.direction === 'descending' ? 'text-primary dark:text-dark-primary' : 'text-gray-400 dark:text-gray-600'}`} fill="currentColor" viewBox="0 0 24 24"><path d="M0 2h24l-12 20z"/></svg>
              </div>
          </div>
      </th>
  );

  return (
    <div className="space-y-4">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-secondary-foreground hover:text-primary dark:text-dark-secondary-foreground dark:hover:text-dark-primary transition-colors"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Back to Events
      </button>

      {/* Banner Card */}
      <div className="bg-card dark:bg-dark-card rounded-lg shadow-sm border border-border dark:border-dark-border overflow-hidden">
        {/* Banner pattern background */}
        <div className="h-[76px] bg-blue-50 dark:bg-[#1e293b]"></div>
        
        <div className="px-5 pb-5 relative flex flex-col md:flex-row justify-between items-start md:items-end -mt-10 md:-mt-12 gap-4">
          
          {/* User Info Section (Left) */}
          <div className="flex items-end gap-4">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-card dark:border-dark-card overflow-hidden bg-background">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="pb-1">
              <h1 className="text-xl md:text-2xl font-bold text-primary dark:text-dark-primary tracking-tight">{user.name}</h1>
              <div className="text-xs md:text-sm text-secondary-foreground dark:text-dark-secondary-foreground font-medium mt-0.5 mb-1 block">
                {user.email}
              </div>
              <div className="flex items-center gap-3 text-xs md:text-sm mt-1">
                <div className="text-secondary-foreground dark:text-dark-secondary-foreground">
                  <span className="font-bold text-primary dark:text-dark-primary mr-1">{user.eventsHosted}</span>Hosted
                </div>
                <div className="text-secondary-foreground dark:text-dark-secondary-foreground">
                  <span className="font-bold text-primary dark:text-dark-primary mr-1">{user.eventsAttended}</span>Registered
                </div>
              </div>
            </div>
          </div>

          {/* Contact & Meta Section (Right) */}
          <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-blue-100 dark:divide-blue-900/30 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-lg shadow-sm w-full md:w-auto mt-2 md:mt-0">
            
            {/* Phone */}
            <div className="p-3 flex flex-col gap-1 whitespace-nowrap bg-[#e4f0ff] dark:bg-blue-950/20">
              <span className="text-[10px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Phone no.</span>
              <div className="flex items-center gap-1.5 text-xs md:text-sm text-primary dark:text-dark-primary font-medium">
                <PhoneIcon className="w-3.5 h-3.5 text-muted-foreground" />
                {user.phone}
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-3 flex flex-col gap-1 whitespace-nowrap bg-[#e4f0ff] dark:bg-blue-950/20">
              <span className="text-[10px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">LinkedIn ID</span>
              <a 
                href={`https://${user.linkedin}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs md:text-sm text-primary dark:text-dark-primary hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                {user.linkedin.replace('linkedin.com/in/', '')}
              </a>
            </div>

            {/* Member Since */}
            <div className="p-3 flex flex-col gap-1 whitespace-nowrap bg-[#e4f0ff] dark:bg-blue-950/20">
              <span className="text-[10px] font-semibold text-secondary-foreground dark:text-dark-secondary-foreground uppercase tracking-wider">Member Since</span>
              <div className="flex items-center gap-1.5 text-xs md:text-sm text-primary dark:text-dark-primary font-medium">
                <CalendarIcon className="w-3.5 h-3.5 text-muted-foreground" />
                {memberSince}
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-border dark:border-dark-border mt-6">
        <button
          className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 -mb-[1px] ${activeTab === 'hosted' ? 'border-[#3b414e] text-[#3b414e] dark:border-white dark:text-white' : 'border-transparent text-secondary-foreground hover:text-primary dark:text-dark-secondary-foreground dark:hover:text-dark-primary'}`}
          onClick={() => setActiveTab('hosted')}
        >
          Hosted
        </button>
        <button
          className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 -mb-[1px] ${activeTab === 'registered' ? 'border-[#3b414e] text-[#3b414e] dark:border-white dark:text-white' : 'border-transparent text-secondary-foreground hover:text-primary dark:text-dark-secondary-foreground dark:hover:text-dark-primary'}`}
          onClick={() => setActiveTab('registered')}
        >
          Registered
        </button>
      </div>

      {/* Tab Content */}
      <div className="pt-2">
        {activeTab === 'hosted' && (
          <div className="bg-card dark:bg-dark-card rounded-lg border border-border dark:border-dark-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
                <thead>
                  <tr className="bg-[#f8fafc] dark:bg-[#1e293b]/50 border-b border-border/50 dark:border-dark-border/50">
                    <TableHeader column="name" label="Event Name" />
                    <TableHeader column="id" label="Event ID" />
                    <TableHeader column="eventType" label="Event Type" />
                    <TableHeader column="dateTime" label="Event Date and Time" />
                    <TableHeader column="location" label="Location" />
                    <TableHeader column="price" label="Price (Free/Paid)" />
                    <TableHeader column="totalAttendees" label="Total Attendee" align="right" />
                    <TableHeader column="totalRevenue" label="Total Revenue" align="right" />
                    <TableHeader column="seediconEarnings" label="Seedicon Earnings" align="right" />
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event Page</th>
                    <TableHeader column="createdOn" label="Created On" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 dark:divide-dark-border/50 text-[13px]">
                  {sortedEvents.map((event) => (
                    <tr key={event.id} className="hover:bg-muted/30 dark:hover:bg-dark-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-[#1e293b] dark:text-white">{event.name}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.id}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${event.eventType === 'Online' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}>
                          {event.eventType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.dateTime}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.eventType === 'Online' ? '-' : event.location}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.price}</td>
                      <td className="px-4 py-3 text-right text-secondary-foreground dark:text-dark-secondary-foreground">{event.totalAttendees}</td>
                      <td className="px-4 py-3 text-right text-secondary-foreground dark:text-dark-secondary-foreground">
                        {event.totalRevenue > 0 ? `₹${event.totalRevenue.toLocaleString()}` : '0'}
                      </td>
                      <td className="px-4 py-3 text-right text-secondary-foreground dark:text-dark-secondary-foreground">
                        {event.seediconEarnings > 0 ? `₹${event.seediconEarnings.toLocaleString()}` : '0'}
                      </td>
                      <td className="px-4 py-3">
                        <a href="#" className="font-medium text-[#1e293b] dark:text-white hover:text-blue-600 dark:hover:text-blue-400 underline underline-offset-4 decoration-border dark:decoration-dark-border hover:decoration-blue-600 dark:hover:decoration-blue-400 transition-colors">
                          View Event
                        </a>
                      </td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.createdOn}</td>
                    </tr>
                  ))}
                  {sortedEvents.length === 0 && (
                    <tr>
                      <td colSpan={11} className="px-4 py-8 text-center text-secondary-foreground dark:text-dark-secondary-foreground">
                        No hosted events found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {activeTab === 'registered' && (
          <div className="bg-card dark:bg-dark-card rounded-lg border border-border dark:border-dark-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-w-max">
                <thead>
                  <tr className="bg-[#f8fafc] dark:bg-[#1e293b]/50 border-b border-border/50 dark:border-dark-border/50">
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event Name</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event ID</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event Type</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event Date and Time</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Location</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground text-right">No. of Ticket</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground text-right">Total Amount</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Event Page</th>
                    <th className="px-4 py-3 text-xs font-semibold text-secondary-foreground dark:text-dark-secondary-foreground">Booked on</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 dark:divide-dark-border/50 text-[13px]">
                  {ALEX_RIVERA_REGISTERED_EVENTS.map((event) => (
                    <tr key={event.id} className="hover:bg-muted/30 dark:hover:bg-dark-muted/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-[#1e293b] dark:text-white">{event.name}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.id}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${event.eventType === 'Online' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}>
                          {event.eventType}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.dateTime}</td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.eventType === 'Online' ? '-' : event.location}</td>
                      <td className="px-4 py-3 text-right text-secondary-foreground dark:text-dark-secondary-foreground">
                        {String(event.noOfTickets).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-3 text-right text-secondary-foreground dark:text-dark-secondary-foreground">
                        {event.totalAmount > 0 ? `₹${event.totalAmount.toLocaleString()}` : '0'}
                      </td>
                      <td className="px-4 py-3">
                        <a href="#" className="font-medium text-[#1e293b] dark:text-white hover:text-blue-600 dark:hover:text-blue-400 underline underline-offset-4 decoration-border dark:decoration-dark-border hover:decoration-blue-600 dark:hover:decoration-blue-400 transition-colors">
                          View Event
                        </a>
                      </td>
                      <td className="px-4 py-3 text-secondary-foreground dark:text-dark-secondary-foreground">{event.bookedOn}</td>
                    </tr>
                  ))}
                  {ALEX_RIVERA_REGISTERED_EVENTS.length === 0 && (
                    <tr>
                      <td colSpan={9} className="px-4 py-8 text-center text-secondary-foreground dark:text-dark-secondary-foreground">
                        No registered events found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
