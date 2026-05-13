// lib/utils/appointmentHelpers.ts
export const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
};

export const getConsultationTypeDisplay = (type: string): string => {
  switch(type) {
    case 'VIDEO': return 'Video Call';
    case 'AUDIO': return 'Audio Call';
    case 'CHAT': return 'Chat';
    default: return type;
  }
};

export const getStatusConfig = (status: string): { text: string; bgColor: string; textColor: string } => {
  switch(status) {
    case 'PENDING':
      return { text: 'Pending', bgColor: 'bg-yellow-100', textColor: 'text-yellow-700' };
    case 'CONFIRMED':
      return { text: 'Confirmed', bgColor: 'bg-blue-100', textColor: 'text-blue-700' };
    case 'COMPLETED':
      return { text: 'Completed', bgColor: 'bg-green-100', textColor: 'text-green-700' };
    case 'CANCELLED':
      return { text: 'Cancelled', bgColor: 'bg-red-100', textColor: 'text-red-700' };
    default:
      return { text: status, bgColor: 'bg-gray-100', textColor: 'text-gray-700' };
  }
};

// Default avatar (you can replace with your own default image)
export const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80";
