import type { Project } from '@/lib/types';

export const ransacGolang: Project = {
  slug: 'ransac-golang',
  name: 'RANSAC Golang',
  tagline: 'Concurrent RANSAC implementation for dominant-plane detection in 3D point clouds.',
  description:
    'A Go pipeline that runs RANSAC iterations concurrently to find dominant planes in a point cloud. Exercise in Go concurrency primitives.',
  tags: ['Go', 'Concurrency', 'Algorithms'],
  repo: 'pranav-kural/ransac-golang',
  status: 'past',
  period: '2022',
};
