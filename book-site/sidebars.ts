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
    '00-Introduction',
    {
      type: 'category',
      label: 'Module 1 – The Robotic Nervous System (ROS 2)',
      items: [
        'Module1/01-ROS2-Nodes-Topics-Services',
        'Module1/02-Bridging-Python-Agents-to-ROS',
        'Module1/03-URDF-and-Humanoid-Description',
      ],
    },
    {
      type: 'category',
      label: 'Module 2 – The Digital Twin (Gazebo & Unity)',
      items: [
        'Module2/04-Gazebo-Physics-and-Sensors',
        'Module2/05-High-Fidelity-Simulation-in-Unity',
        'Module2/06-Simulating-LiDAR-Depth-IMUs',
      ],
    },
    {
      type: 'category',
      label: 'Module 3 – The AI-Robot Brain (NVIDIA Isaac)',
      items: [
        'Module3/07-Isaac-Sim-and-Synthetic-Data',
        'Module3/08-Isaac-ROS-VSLAM-and-Navigation',
        'Module3/09-Nav2-for-Bipedal-Humanoids',
      ],
    },
    {
      type: 'category',
      label: 'Module 4 – Vision-Language-Action (VLA)',
      items: [
        'Module4/10-Voice-to-Action-with-Whisper',
        'Module4/11-LLM-Planning-to-ROS-Actions',
        'Module4/12-Capstone-Autonomous-Humanoid',
      ],
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'Appendices/A-Hardware-Requirements',
        'Appendices/B-Recommended-Edge-Kits',
        'Appendices/C-Cloud-vs-On-Prem-Tradeoffs',
        'Appendices/D-Troubleshooting-Common-Issues',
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
