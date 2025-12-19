// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Physical AI & Humanoid Robotics',
      items: [
        'physical-ai-robotics/index',
        'physical-ai-robotics/learning-objectives',
        'physical-ai-robotics/chapter-1-ros2-architecture',
        'physical-ai-robotics/chapter-2-python-agents',
        'physical-ai-robotics/chapter-3-urdf-modeling',
      ],
    },
    {
      type: 'category',
      label: 'Digital Twin Simulation (Gazebo & Unity)',
      items: [
        'digital-twin-sim/index',
        'digital-twin-sim/chapter-1-gazebo-physics',
        'digital-twin-sim/chapter-2-unity-interaction',
        'digital-twin-sim/chapter-3-sensor-simulation',
      ],
    },
  ],
};

module.exports = sidebars;