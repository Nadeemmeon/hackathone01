import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/hackathone01/',
    component: ComponentCreator('/hackathone01/', '3cc'),
    routes: [
      {
        path: '/hackathone01/',
        component: ComponentCreator('/hackathone01/', 'f80'),
        routes: [
          {
            path: '/hackathone01/',
            component: ComponentCreator('/hackathone01/', '850'),
            routes: [
              {
                path: '/hackathone01/intro',
                component: ComponentCreator('/hackathone01/intro', 'ccb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathone01/physical-ai-robotics/',
                component: ComponentCreator('/hackathone01/physical-ai-robotics/', '389'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathone01/physical-ai-robotics/chapter-1-ros2-architecture',
                component: ComponentCreator('/hackathone01/physical-ai-robotics/chapter-1-ros2-architecture', '857'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathone01/physical-ai-robotics/chapter-2-python-agents',
                component: ComponentCreator('/hackathone01/physical-ai-robotics/chapter-2-python-agents', '8cd'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathone01/physical-ai-robotics/chapter-3-urdf-modeling',
                component: ComponentCreator('/hackathone01/physical-ai-robotics/chapter-3-urdf-modeling', 'eba'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/hackathone01/physical-ai-robotics/learning-objectives',
                component: ComponentCreator('/hackathone01/physical-ai-robotics/learning-objectives', 'd56'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
