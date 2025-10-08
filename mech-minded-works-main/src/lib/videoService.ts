export interface Video {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  uploadDate: string;
  tags: string[];
}

// 模拟本地存储
const STORAGE_KEY = 'mech_videos';

// 获取所有视频
export const getVideos = (): Video[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading videos:', error);
  }
  
  // 返回默认视频数据
  return [
    {
      id: "1",
      title: "四连杆机构运动仿真",
      description: "展示四连杆机构的运动学分析，包含位移、速度和加速度曲线",
      category: "运动仿真",
      duration: "2:30",
      thumbnail: "/placeholder.svg",
      videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      uploadDate: "2024-01-15",
      tags: ["四连杆", "运动学", "机构设计"]
    },
    {
      id: "2",
      title: "齿轮传动系统动力学分析",
      description: "齿轮传动系统的动力学仿真，分析传动效率和振动特性",
      category: "运动仿真",
      duration: "3:45",
      thumbnail: "/placeholder.svg",
      videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      uploadDate: "2024-01-20",
      tags: ["齿轮传动", "动力学", "振动分析"]
    },
    {
      id: "3",
      title: "机械臂CAD建模过程",
      description: "使用SolidWorks进行机械臂的完整建模过程演示",
      category: "设计画图",
      duration: "5:20",
      thumbnail: "/placeholder.svg",
      videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      uploadDate: "2024-01-25",
      tags: ["CAD", "SolidWorks", "机械臂"]
    },
    {
      id: "4",
      title: "悬臂梁应力分析",
      description: "悬臂梁在集中载荷作用下的有限元应力分析",
      category: "有限元仿真",
      duration: "4:15",
      thumbnail: "/placeholder.svg",
      videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
      uploadDate: "2024-02-01",
      tags: ["有限元", "应力分析", "悬臂梁"]
    }
  ];
};

// 保存视频数据
export const saveVideos = (videos: Video[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(videos));
  } catch (error) {
    console.error('Error saving videos:', error);
  }
};

// 添加新视频
export const addVideo = (video: Omit<Video, 'id' | 'uploadDate'>): Video => {
  const videos = getVideos();
  const newVideo: Video = {
    ...video,
    id: Date.now().toString(),
    uploadDate: new Date().toISOString().split('T')[0]
  };
  
  const updatedVideos = [newVideo, ...videos];
  saveVideos(updatedVideos);
  return newVideo;
};

// 更新视频
export const updateVideo = (id: string, updates: Partial<Video>): Video | null => {
  const videos = getVideos();
  const index = videos.findIndex(video => video.id === id);
  
  if (index === -1) return null;
  
  const updatedVideo = { ...videos[index], ...updates };
  videos[index] = updatedVideo;
  saveVideos(videos);
  
  return updatedVideo;
};

// 删除视频
export const deleteVideo = (id: string): boolean => {
  const videos = getVideos();
  const filteredVideos = videos.filter(video => video.id !== id);
  
  if (filteredVideos.length === videos.length) {
    return false; // 没有找到要删除的视频
  }
  
  saveVideos(filteredVideos);
  return true;
};

// 根据分类获取视频
export const getVideosByCategory = (category: string): Video[] => {
  const videos = getVideos();
  if (category === 'all') return videos;
  return videos.filter(video => video.category === category);
};

// 搜索视频
export const searchVideos = (query: string): Video[] => {
  const videos = getVideos();
  const lowerQuery = query.toLowerCase();
  
  return videos.filter(video =>
    video.title.toLowerCase().includes(lowerQuery) ||
    video.description.toLowerCase().includes(lowerQuery) ||
    video.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}; 