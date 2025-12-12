import React from 'react';

const GitLabIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    width="28"
    height="28"
    aria-hidden="true"
    {...props}
  >
    <path fill="#E24329" d="M128 20.7l21.8 60.2 63.4 1.8-48.5 35.1 17.8 61.1L128 158.6 73.5 178.9l17.8-61.1L42.8 116.7l63.4-1.8L128 20.7z" />
    <path fill="#FC6D26" d="M128 20.7L94.4 116.3 73.5 178.9 128 158.6V20.7z" opacity="0.95" />
    <path fill="#FCA326" d="M128 20.7l33.6 95.6L182.5 178.9 128 158.6V20.7z" opacity="0.95" />
  </svg>
);

export default GitLabIcon;
