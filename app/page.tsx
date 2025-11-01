"use client";

import { useState } from "react";

const CheckboxIcon = ({ checked, isHovered }: { checked: boolean; isHovered: boolean }) => (
  <svg
    width={35}
    height={35}
    viewBox="0 0 35 35"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="checkbox-icon"
  >
    {/* Outer glow for hover state */}
    {isHovered && !checked && (
      <rect
        opacity="0.1"
        x="3.5"
        y="3.5"
        width={28}
        height={28}
        rx="7.5"
        stroke="#2469F6"
        strokeWidth={3}
      />
    )}
    {isHovered && checked && (
      <rect
        opacity="0.1"
        x="3.5"
        y="3.5"
        width={28}
        height={28}
        rx="7.5"
        fill="#2469F6"
        stroke="#2469F6"
        strokeWidth={3}
      />
    )}
    
    <g clipPath="url(#clip0_16008)">
      <rect 
        x={6} 
        y={6.5} 
        width={23} 
        height={23} 
        rx={6} 
        fill={checked ? (isHovered ? "#5087F8" : "#2469F6") : "white"} 
      />
      <rect
        opacity={checked ? 1 : 0.6}
        x={6.5}
        y={7}
        width={22}
        height={22}
        rx={5.5}
        stroke={checked ? "transparent" : (isHovered ? "#BDBDBD" : "#CDCDCD")}
      />
    </g>
    
    {/* Checkmark */}
    {checked && (
      <path
        d="M9 19.6L15.0345 24.9672C15.055 24.9854 15.0863 24.9837 15.1047 24.9635L26 13"
        stroke="white"
        strokeLinecap="round"
      />
    )}
    
    {/* Hover state checkmark (gray) for unchecked */}
    {!checked && isHovered && (
      <path
        d="M9 19.6L15.0345 24.9672C15.055 24.9854 15.0863 24.9837 15.1047 24.9635L26 13"
        stroke="#878787"
        strokeLinecap="round"
      />
    )}
    
    <defs>
      <clipPath id="clip0_16008">
        <rect x={6} y={6.5} width={23} height={23} rx={6} fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default function Home() {
  const [allPagesChecked, setAllPagesChecked] = useState(false);
  const [allPagesHovered, setAllPagesHovered] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);
  const [buttonActive, setButtonActive] = useState(false);
  const [pages, setPages] = useState([
    { id: 1, name: "Page 1", checked: false, hovered: false },
    { id: 2, name: "Page 2", checked: false, hovered: false },
    { id: 3, name: "Page 3", checked: false, hovered: false },
    { id: 4, name: "Page 4", checked: false, hovered: false },
  ]);

  const toggleAllPages = () => {
    const newChecked = !allPagesChecked;
    setAllPagesChecked(newChecked);
    setPages(pages.map(page => ({ ...page, checked: newChecked })));
  };

  const togglePage = (id: number) => {
    setPages(pages.map(page => 
      page.id === id ? { ...page, checked: !page.checked } : page
    ));
  };

  const setPageHover = (id: number, hovered: boolean) => {
    setPages(pages.map(page => 
      page.id === id ? { ...page, hovered } : page
    ));
  };

  return (
    <div className="main-container">
      <div className="container">
        {/* Header with "All pages" */}
        <div className="section-wrapper">
          <div 
            className="header-row" 
            onClick={toggleAllPages}
            onMouseEnter={() => setAllPagesHovered(true)}
            onMouseLeave={() => setAllPagesHovered(false)}
          >
            <p className="telxt">All pages</p>
            <CheckboxIcon checked={allPagesChecked} isHovered={allPagesHovered} />
          </div>
        </div>

        {/* Divider */}
        <div className="divider-container">
          <svg width={340} height={1} viewBox="0 0 340 1" fill="none" xmlns="http://www.w3.org/2000/svg" className="divider">
            <line x1="0.35" y1="0.349997" x2="339.65" y2="0.349997" stroke="#CDCDCD" strokeWidth="0.7" strokeLinecap="round" />
          </svg>
        </div>

        {/* Pages List */}
        <div className="pages-list-container">
          {pages.map((page, index) => (
            <div 
              key={page.id} 
              className="page-item-row"
              style={{ top: index * 42 - 1 }}
              onClick={() => togglePage(page.id)}
              onMouseEnter={() => setPageHover(page.id, true)}
              onMouseLeave={() => setPageHover(page.id, false)}
            >
              <p className="text">{page.name}</p>
              <CheckboxIcon checked={page.checked} isHovered={page.hovered} />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-container">
          <svg width={340} height={1} viewBox="0 0 340 1" fill="none" xmlns="http://www.w3.org/2000/svg" className="divider">
            <line x1="0.35" y1="0.349997" x2="339.65" y2="0.349997" stroke="#CDCDCD" strokeWidth="0.7" strokeLinecap="round" />
          </svg>
        </div>

        {/* Done Button */}
        <div className="button-section">
          <div 
            className="button"
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => { setButtonHovered(false); setButtonActive(false); }}
            onMouseDown={() => setButtonActive(true)}
            onMouseUp={() => setButtonActive(false)}
            style={{ 
              background: buttonActive ? "#ffce22" : (buttonHovered ? "#ffd84d" : "#ffce22")
            }}
          >
            <p className="button-text">Done</p>
          </div>
        </div>
      </div>
    </div>
  );
}
