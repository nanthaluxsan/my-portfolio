import myPhoto from "./engineering.png";
import avatardesign from "./data-engineer.png";

const projects = [
  {
    title: "Cyberattack Detection and Classification of Power Converters in Islanded Microgrids using Deep Learning Approaches",
    description: [
      "Designed a detailed islanded microgrid model in MATLAB to study dynamic behavior of power converters under normal and cyberattack conditions.",
      "Simulated False Data Injection (FDI) and Denial of Service (DoS) attack scenarios to assess their impact on voltage stability and control performance.",
      "Developed a data-driven detection and classification framework to identify and categorize different types of cyberattacks, improving overall microgrid security.",
      "Integrated MATLAB-based simulations with Python tools for data analysis, feature extraction, and performance evaluation of the detection system."
    ],
    tools: "MATLAB, Python, TensorFlow, PyTorch",
    date: "2023–2024",
    author: "Nanthaluxsan",
    avatar: myPhoto, // cybersecurity icon
    link: "#"
  },
  {
    title: "Robust Control of Grid-Connected Solar PV Systems with Battery Storage for EV Charging",
    description: [
      "Developing a robust control framework for grid-connected solar photovoltaic systems integrated with battery energy storage for EV charging.",
      "Exploring Nonlinear Negative-Imaginary (NNI) systems theory to enhance stability and disturbance rejection under variable solar generation and load conditions.",
      "Modeling PV–battery–EV charging dynamics in MATLAB/Simulink, evaluating controller performance under grid disturbances and nonlinear operating scenarios."
    ],
    tools: "MATLAB/Simulink, Control Theory, Nonlinear Negative-Imaginary (NNI) Systems",
    date: "2025–Present",
    author: "Nanthaluxsan",
    avatar: "avatardesign", // solar panel icon
    link: "#"
  },
  {
    title: "Automated Detection of Abusive Content in Memes",
    description: [
      "Developed an end-to-end system for detecting and classifying abusive content in memes, identifying abusive text and images with high accuracy.",
      "Implemented Paddle-OCR for extracting text from memes and BERT for abusive content classification.",
      "Created a web interface with Flask and React for dynamic user interaction.",
      "Developed an image processing pipeline to analyze visual content and combine text/image results for accurate classification."
    ],
    tools: "Paddle-OCR, BERT, Image Processing, Flask, React, Python",
    date: "2024",
    author: "Nanthaluxsan",
    avatar: "avatardesign", // meme icon
    link: "#"
  },
  {
    title: "Smart Weather Station with IoT",
    description: [
      "Developed an Arduino-based system for real-time monitoring of temperature, gas levels, humidity, and precipitation.",
      "Implemented seamless data transmission to a cloud platform for continuous updates.",
      "Integrated mobile and web-based monitoring to allow users to view real-time data and receive notifications."
    ],
    tools: "Arduino C, IoT",
    date: "2023",
    author: "Nanthaluxsan",
    avatar: "avatardesign", // weather icon
    link: "#"
  },
  {
    title: "Smart Medi Box",
    description: [
      "Developed an IoT-based system to automate medicine distribution and improve patient adherence.",
      "Includes automatic notifications via mobile applications to alert patients when it is time to take their medicines."
    ],
    tools: "Arduino C, IoT",
    date: "2023",
    author: "Nanthaluxsan",
    avatar: "avatardesign", // medicine icon
    link: "#"
  }
];

export default projects;
