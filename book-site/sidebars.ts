import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // By default, Docusaurus generates a sidebar from the docs folder structure
  tutorialSidebar: [
    'introduction',
    {
      type: 'category',
      label: 'Module 1 – The Robotic Nervous System (ROS 2)',
      items: [
        'Module1/ros2-nodes-topics-services',
        'Module1/bridging-python-agents-to-ros',
        'Module1/urdf-humanoid-description',
      ],
    },
    {
      type: 'category',
      label: 'Module 2 – The Digital Twin (Gazebo & Unity)',
      items: [
        'Module2/gazebo-physics-sensors',
        'Module2/unity-high-fidelity-simulation',
        'Module2/simulating-lidar-depth-imus',
      ],
    },
    {
      type: 'category',
      label: 'Module 3 – The AI-Robot Brain (NVIDIA Isaac)',
      items: [
        'Module3/isaac-sim-synthetic-data',
        'Module3/isaac-ros-vslam-navigation',
        'Module3/nav2-for-bipedal-humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 4 – Vision-Language-Action (VLA)',
      items: [
        'Module4/voice-to-action-whisper',
        'Module4/llm-planning-ros-actions',
        'Module4/capstone-autonomous-humanoid',
      ],
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'Appendices/hardware-requirements',
        'Appendices/recommended-edge-kits',
        'Appendices/cloud-vs-on-prem-tradeoffs',
        'Appendices/troubleshooting-common-issues',
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
