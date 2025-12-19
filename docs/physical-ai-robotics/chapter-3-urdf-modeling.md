---
sidebar_position: 5
title: "Chapter 3: Modeling the Body with URDF"
---

# Chapter 3: Modeling the Body with URDF

## Learning Objectives

After completing this chapter, you should be able to:
- Explain how URDF represents humanoid kinematics and joints
- Describe the role of URDF in both simulation and control
- Understand the structure of URDF files and how they represent robot kinematics
- Apply URDF concepts to robot simulation and control systems

## Introduction

The Unified Robot Description Format (URDF) is the standard for describing robot models in ROS. For humanoid robots, URDF provides the essential link between the physical robot and its digital representation, enabling both simulation and real-world control. This chapter explores how URDF models the kinematic structure of humanoid robots and how these models are used in both simulated and real environments.

## Understanding URDF Structure

URDF is an XML-based format that describes a robot's physical and kinematic properties. A URDF model consists of:

- **Links**: Represent rigid bodies (e.g., robot limbs, torso, head)
- **Joints**: Define how links connect and move relative to each other
- **Visual and Collision properties**: Define how the robot appears and interacts physically

### Links

Links represent the rigid parts of a robot. For a humanoid robot, typical links include:
- Base link (usually the torso or pelvis)
- Limb segments (upper arm, lower arm, hand, thigh, shank, foot)
- Head and neck segments
- Individual finger segments (for detailed hand models)

Each link can have:
- Mass and inertia properties
- Visual representation (for display)
- Collision geometry (for physics simulation)

### Joints

Joints define the connection between links and specify how they can move relative to each other. For humanoid robots, common joint types include:

- **Revolute joints**: Allow rotation around a single axis (like human joints)
- **Continuous joints**: Like revolute but without limits (e.g., head rotation)
- **Prismatic joints**: Allow linear sliding motion
- **Fixed joints**: Connect links without allowing relative motion

Each joint specifies:
- Parent and child links
- Joint type
- Joint limits (if applicable)
- Axis of rotation/translation

## URDF for Humanoid Kinematics

### Kinematic Chain Representation

Humanoid robots have complex kinematic structures that URDF represents as chains of links connected by joints. For example, an arm would be modeled as:

```
torso → shoulder → upper_arm → elbow → lower_arm → wrist → hand
```

Each connection is a joint that allows specific types of movement, matching the degrees of freedom in the physical robot.

### Example URDF Structure for a Simple Humanoid

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.3 0.2 0.4"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.2 0.4"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.002" ixy="0.0" ixz="0.0" iyy="0.002" iyz="0.0" izz="0.002"/>
    </inertial>
  </link>

  <!-- Neck joint -->
  <joint name="neck_joint" type="revolute">
    <parent link="base_link"/>
    <child link="head"/>
    <origin xyz="0 0 0.3" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="100" velocity="1"/>
  </joint>

  <!-- Left arm (simplified) -->
  <link name="left_upper_arm">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.004" ixy="0.0" ixz="0.0" iyy="0.004" iyz="0.0" izz="0.0001"/>
    </inertial>
  </link>

  <joint name="left_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_upper_arm"/>
    <origin xyz="0.2 0 0.1" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="2"/>
  </joint>
</robot>
```

## Role of URDF in Simulation

### Physics Simulation

URDF models are essential for physics simulation because they provide:
- Mass and inertia properties for realistic physics
- Collision geometry for contact detection
- Joint constraints for realistic movement

Simulators like Gazebo use URDF models to:
- Simulate robot dynamics
- Test control algorithms in a safe environment
- Validate robot behavior before deployment on real hardware

### Visualization

URDF models enable:
- 3D visualization of robots in simulation environments
- Integration with RViz for monitoring and debugging
- Animation of robot movements based on joint positions

## Role of URDF in Real Robot Control

### Kinematic Calculations

URDF models are used for:
- Forward kinematics: calculating end-effector position from joint angles
- Inverse kinematics: calculating joint angles for desired end-effector position
- Collision avoidance: checking for self-collision and environment collision

### Robot State Publishing

The `robot_state_publisher` package uses URDF to:
- Transform joint positions into 3D poses of all robot links
- Publish TF (Transform) trees showing the robot's current configuration
- Enable other ROS nodes to understand the robot's spatial relationships

### Motion Planning

URDF models are essential for motion planning packages like MoveIt because they:
- Define the robot's kinematic structure
- Specify collision geometry for obstacle avoidance
- Enable calculation of valid joint configurations

## Text-Based Diagram Description: URDF Model Structure

Imagine a humanoid robot model with the following hierarchical structure:

```
                    URDF Robot Model
                           |
                   +-------v-------+
                   |   base_link   |
                   +-------+-------+
                           |
            +--------------+--------------+
            |                             |
    +-------v-------+             +-------v-------+
    |   head link   |       +-----v---------+-----+
    +---------------+       |  torso links  | ... |
                          +---------------+-----+
                                    |
                    +---------------v---------------+
                    |   limb link chains (arms, legs)   |
                    +-------------------------------+
                                    |
                    +---------------+---------------+
                    |        joint constraints        |
                    +-------------------------------+
```

In this structure:
- The base_link serves as the root of the kinematic tree
- Each link represents a rigid body segment
- Joints define how links connect and move relative to each other
- The complete model enables both forward and inverse kinematic calculations

## Best Practices for URDF Modeling

### 1. Accurate Physical Properties

- Use realistic mass and inertia values based on the physical robot
- Ensure collision geometry is appropriate for physics simulation
- Match visual geometry to the physical appearance of the robot

### 2. Proper Joint Limits

- Set realistic joint limits that match the physical robot's capabilities
- Include appropriate effort and velocity limits
- Consider safety margins in joint limit settings

### 3. Hierarchical Organization

- Organize links in a logical kinematic tree
- Use descriptive names for links and joints
- Consider using Xacro (XML Macros) for complex models to avoid repetition

### 4. Validation

- Use tools like `check_urdf` to validate URDF syntax
- Test the model in simulation before using with real hardware
- Verify that kinematic calculations work as expected

## Summary

URDF provides the essential bridge between the physical and digital worlds for humanoid robots. By accurately modeling robot kinematics and physical properties, URDF enables both simulation and real-world control. Understanding URDF is crucial for anyone working with humanoid robots, as it underlies everything from motion planning to physics simulation.

## Key Takeaways

1. URDF describes robot structure using links and joints
2. Models enable both simulation and real robot control
3. Proper physical properties are essential for realistic simulation
4. URDF is used by various ROS tools for kinematic calculations
5. Best practices ensure accurate and usable robot models