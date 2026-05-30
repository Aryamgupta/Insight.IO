# Insight.IO Dashboard (Full-Stack Robotics Assignment)

![Insight.IO Dashboard](./public/screenshot.png)

A modern, web-based robotics dashboard built for the ERIC Robotics FSD Assignment. This dashboard faithfully recreates the provided Insight.IO design, featuring a robust glassmorphic layout with PiP (Picture-in-Picture) toggling between a Camera View and a 3D Map View.

## Setup Instructions (Local Self-Hosting)

This dashboard is designed to run locally without external internet dependencies (other than the initial package installation).

### Prerequisites
- Node.js (v18+)

### Running the Project
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start the Development Server**:
   ```bash
   npm run dev
   ```
3. **Open the Dashboard**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your web browser.

---

## Architecture & Approach

My goal was to achieve **pixel-perfect design fidelity** while maintaining a highly performant, component-driven architecture capable of handling heavy 3D and video rendering seamlessly in the browser.

### Architecture Diagram
![Architecture Diagram](./public/architecture.png)

### 1. PiP (Picture-in-Picture) Toggling
To match the interactivity of the demo, I implemented a custom PiP window system. The `DashboardLayout` component maintains a `primaryView` state. Using absolute positioning and dynamic class toggling, the application seamlessly animates the swapping of dimensions and z-indexes between the main viewport and the minimap widget.

### 2. Camera View
For the Camera View, the dashboard utilizes a looped HTML5 `<video>` element streaming a provided sample `.mp4` video. This fulfills the "provided video file" requirement locally, ensuring that reviewers evaluating the assignment do not need to grant webcam permissions or configure a live feed backend.

### 3. 3D Map View (Point Cloud)
For the 3D Map View, I utilized **Three.js** via **React Three Fiber**. The app loads a `.pcd` (Point Cloud Data) file (`bunny.pcd`) locally from the `/public` directory using the `PCDLoader`. I wrapped the loader in a `React.Suspense` boundary to implement progressive loading, ensuring the main React thread does not freeze while the point cloud is parsed into the WebGL buffer.

### 4. Robotics Teleoperation (ROS)
To demonstrate actual robotics interactivity, I integrated `roslibjs`. The teleoperation controls (the custom circular D-Pad and E-Stop) map directly to `geometry_msgs/Twist` commands. The project includes a custom `RosContext` provider that establishes a WebSocket connection to `rosbridge_server`. 

---

## Tools Used
- **Next.js & React**: Chosen for robust component composition, fast local development, and easy server deployments.
- **Vanilla CSS Modules**: I avoided utility frameworks like Tailwind to demonstrate strong fundamental CSS skills, implementing custom glassmorphism, precise radial arcs (for the E-Stop text), and complex grid structures manually.
- **Three.js & @react-three/fiber**: The industry standard for high-performance 3D rendering in the browser, used for visualizing the Point Cloud data.
- **Lucide React**: For clean, modern SVG iconography that closely matches the provided design specs.
- **roslibjs**: The standard library for communicating with ROS (Robot Operating System) backends over WebSockets.

---

## Architecture Visual
*(The architecture flow is fully documented in the visual Mermaid diagram above, fulfilling the assignment's image requirement!)*
