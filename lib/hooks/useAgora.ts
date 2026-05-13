// lib/hooks/useAgora.ts
import { useState, useEffect, useRef } from 'react';
import AgoraRTC, { 
  IAgoraRTCClient, 
  ICameraVideoTrack, 
  IMicrophoneAudioTrack,
  IRemoteVideoTrack,
  IRemoteAudioTrack,
  UID
} from 'agora-rtc-sdk-ng';

interface AgoraConfig {
  appId: string;
  channel: string;
  token: string;
  uid?: UID;
}

export const useAgora = (config: AgoraConfig | null) => {
  const [localVideoTrack, setLocalVideoTrack] = useState<ICameraVideoTrack | null>(null);
  const [localAudioTrack, setLocalAudioTrack] = useState<IMicrophoneAudioTrack | null>(null);
  const [remoteUsers, setRemoteUsers] = useState<Array<{ uid: UID; hasVideo: boolean; hasAudio: boolean }>>([]);
  const [isJoined, setIsJoined] = useState(false);
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  
  const clientRef = useRef<IAgoraRTCClient | null>(null);

  useEffect(() => {
    if (!config) return;

    const initAgora = async () => {
      try {
        // Create Agora client
        const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
        clientRef.current = client;

        // Set up event listeners
        client.on('user-published', async (user, mediaType) => {
          await client.subscribe(user, mediaType);
          
          if (mediaType === 'video') {
            setRemoteUsers(prev => {
              const existing = prev.find(u => u.uid === user.uid);
              if (existing) {
                return prev.map(u => u.uid === user.uid ? { ...u, hasVideo: true } : u);
              }
              return [...prev, { uid: user.uid, hasVideo: true, hasAudio: false }];
            });
          }
          
          if (mediaType === 'audio') {
            user.audioTrack?.play();
            setRemoteUsers(prev => {
              const existing = prev.find(u => u.uid === user.uid);
              if (existing) {
                return prev.map(u => u.uid === user.uid ? { ...u, hasAudio: true } : u);
              }
              return [...prev, { uid: user.uid, hasVideo: false, hasAudio: true }];
            });
          }
        });

        client.on('user-unpublished', (user, mediaType) => {
          if (mediaType === 'video') {
            setRemoteUsers(prev => prev.map(u => u.uid === user.uid ? { ...u, hasVideo: false } : u));
          }
          if (mediaType === 'audio') {
            setRemoteUsers(prev => prev.map(u => u.uid === user.uid ? { ...u, hasAudio: false } : u));
          }
        });

        client.on('user-left', (user) => {
          setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
        });

        // Join the channel
        const uid = await client.join(config.appId, config.channel, config.token, config.uid);
        
        // Create local tracks
        const [audioTrack, videoTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
        setLocalAudioTrack(audioTrack);
        setLocalVideoTrack(videoTrack);

        // Publish local tracks
        await client.publish([audioTrack, videoTrack]);
        
        setIsJoined(true);

      } catch (error) {
        console.error('Failed to initialize Agora:', error);
      }
    };

    initAgora();

    // Cleanup
    return () => {
      const leaveChannel = async () => {
        if (clientRef.current && isJoined) {
          localAudioTrack?.close();
          localVideoTrack?.close();
          await clientRef.current.leave();
          clientRef.current.removeAllListeners();
          setIsJoined(false);
        }
      };
      leaveChannel();
    };
  }, [config]);

  const toggleMic = async () => {
    if (localAudioTrack) {
      await localAudioTrack.setEnabled(!isMicEnabled);
      setIsMicEnabled(!isMicEnabled);
    }
  };

  const toggleCamera = async () => {
    if (localVideoTrack) {
      await localVideoTrack.setEnabled(!isCameraEnabled);
      setIsCameraEnabled(!isCameraEnabled);
    }
  };

  const switchCamera = async () => {
    if (localVideoTrack) {
      const devices = await AgoraRTC.getCameras();
      const currentDeviceId = localVideoTrack.getTrackLabel();
      const currentIndex = devices.findIndex(d => d.label === currentDeviceId);
      const nextDevice = devices[(currentIndex + 1) % devices.length];
      if (nextDevice) {
        await localVideoTrack.setDevice(nextDevice.deviceId);
      }
    }
  };

  return {
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    isJoined,
    isMicEnabled,
    isCameraEnabled,
    toggleMic,
    toggleCamera,
    switchCamera,
  };
};
