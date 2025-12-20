# Data Model: Physical AI & Humanoid Robotics Educational Module

## Content Entities

### Module
- **name**: The Robotic Nervous System (ROS 2)
- **description**: Educational module covering middleware foundations for humanoid robot control
- **target_audience**: Advanced students with AI/software engineering background
- **learning_objectives**: Clear objectives for each chapter as specified in requirements
- **chapters**: List of 3 chapters in progressive learning order

### Chapter
- **title**: Chapter title (e.g., "ROS 2 Architecture for Humanoids")
- **number**: Sequential chapter number (1-3)
- **content_type**: Educational content focused on concepts, architecture, and workflows
- **learning_objectives**: Specific learning objectives for the chapter
- **prerequisites**: Previous chapters or concepts required for understanding
- **relationships**: Sequential dependency on previous chapter

### Learning Objective
- **description**: Clear statement of what student should understand after completing the content
- **measurable**: Can be assessed through questions or exercises
- **relevant_to**: Associated chapter or concept

## Content Relationships

- Module contains 3 Chapters in sequential order
- Each Chapter has multiple Learning Objectives
- Chapters have prerequisite relationships (Chapter 2 requires Chapter 1, Chapter 3 requires Chapter 2)
- All content must follow text-based format (no code-heavy tutorials per requirements)

## Validation Rules

- Each chapter must contain exactly one main topic as specified in the feature spec
- All content must be in Docusaurus Markdown format
- No implementation details (code-heavy tutorials) as per global constraints
- Content must support progressive learning (each chapter builds on previous concepts)
- All diagrams must be described textually (no images)