import React, { useState } from 'react';
import { Upload, CheckCircle2, X } from 'lucide-react';

const ContentManagement = () => {
  const [activeTab, setActiveTab] = useState('Hero Section');

  const [alertMessage, setAlertMessage] = useState('');

  const tabs = ['Hero Section', 'About Us', 'Reviews'];

  const [contentData, setContentData] = useState({
    hero: {
      headline: 'Reveal Your Glowing Skin Today',
      subheadline: 'Healthy Skin Starts Here with organic ingredients.',
      buttonText: 'Shop Now',
      image: '/images/hero.jpg',
    },
    about: {
      history: 'SEAN SKIN was founded in 2024 with a simple mission: to provide high-quality, organic skincare products that enhance your natural beauty.',
      vision: 'To become the leading skincare brand in Cambodia, known for our commitment to quality, sustainability, and real results.',
    },
    storeInfo: {
      address: '123 Norodom , Phnom Penh, Cambodia',
      phone: '+855 12 345 678',
      email: 'contact@seanskin.com',
      facebook: 'https://facebook.com/seanskin',
      instagram: 'https://instagram.com/seanskin',
      telegram: 'https://www.pinterest.com/seanskin/',
    }
  });

  const [reviews, setReviews] = useState([
    { id: 1, name: 'Sophea Kim', stars: 5, comment: 'This cleanser is amazing! It leaves my skin so soft.' },
    { id: 2, name: 'Bora Chan', stars: 4, comment: 'Love the serum, but shipping took a bit long.' }
  ]);

  const handleChange = (section, field, value) => {
    setContentData({
      ...contentData,
      [section]: {
        ...contentData[section],
        [field]: value
      }
    });
  };

  const handleHeroImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setContentData({
          ...contentData,
          hero: {
            ...contentData.hero,
            image: reader.result
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const StarRating = ({ rating = 5 }) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={star <= rating ? "#F59E0B" : "#E5DFD5"} 
            className="w-4 h-4 transition-colors"
          >
            <path
              fillRule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005z"
              clipRule="evenodd"
            />
          </svg>
        ))}
      </div>
    );
  };

 
  const handleSaveChanges = (e) => {
    e.preventDefault();
    setAlertMessage(`${activeTab} content has been successfully updated on the website!`);

    
    setTimeout(() => {
      setAlertMessage('');
    }, 3000);
  };

  const handleDeleteReview = (id) => {
    setReviews(reviews.filter(r => r.id !== id));
    setAlertMessage('Review deleted successfully!');
    setTimeout(() => setAlertMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] font-sans text-[#2D312E] space-y-6 relative pb-10">

      {/* CUSTOM ALERT BANNER */}
      {alertMessage && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-[#2D312E] text-[#FBF9F5] px-5 py-3.5 rounded-xl shadow-lg border border-[#404640] transition-all animate-bounce duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{alertMessage}</span>
          <button 
            onClick={() => setAlertMessage('')}
            className="ml-2 text-[#7F8C7D] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#7F8C7D]">Admin Panel</span>
          <h1 className="text-3xl font-Sans font-bold text-[#2D312E] tracking-tight mt-0.5">Content Management</h1>
          <p className="text-sm text-[#7F8C7D] mt-1">Manage texts and store info displayed on the website.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* Navigation Tabs */}
        <div className="w-full lg:w-64 flex flex-col gap-2 bg-[#F3EEE6] p-4 rounded-2xl border border-[#E5DFD5] shadow-sm h-fit">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F8C7D] mb-2 px-2">Website Sections</h3>
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl transition-all duration-200 text-sm font-semibold ${
                activeTab === tab
                  ? 'bg-[#2D312E] text-[#FBF9F5] shadow-md'
                  : 'text-[#7F8C7D] hover:bg-[#E5DFD5]/50 hover:text-[#2D312E]'
              }`}
            >
              <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[15px] ${
                activeTab === tab ? 'bg-[#FBF9F5] text-[#2D312E]' : 'bg-[#E5DFD5] text-[#7F8C7D]'
              }`}>
                {index + 1}
              </span>
              {tab}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="flex-1 bg-[#F3EEE6] p-6 sm:p-8 rounded-2xl border border-[#E5DFD5] shadow-sm">

          {/* HERO SECTION */}
          {activeTab === 'Hero Section' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Hero Section</h2>
                <p className="text-xs text-[#7F8C7D]">Edit the main sliding text at the top of the homepage.</p>
              </div>
              <div className="space-y-4">

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">
                    Image
                  </label>
                  <label className="flex items-center justify-center gap-2 w-full bg-[#FBF9F5] border border-dashed border-[#7F8C7D] p-3 rounded-xl cursor-pointer hover:bg-[#E5DFD5]/30 transition">
                    <Upload className="w-4 h-4 text-[#7F8C7D]" />
                    <span className="text-sm font-semibold">Choose Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleHeroImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">
                    Main Headline
                  </label>
                  <input
                    type="text"
                    value={contentData.hero.headline}
                    onChange={(e) => handleChange('hero', 'headline', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">
                    Sub-headline
                  </label>
                  <input
                    type="text"
                    value={contentData.hero.subheadline}
                    onChange={(e) => handleChange('hero', 'subheadline', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">
                    Button Text
                  </label>
                  <input
                    type="text"
                    value={contentData.hero.buttonText}
                    onChange={(e) => handleChange('hero', 'buttonText', e.target.value)}
                    className="w-full md:w-1/2 bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  />
                </div>

              </div>
              <div className="pt-4 border-t border-[#E5DFD5]">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save Hero Changes</button>
              </div>
            </form>
          )}

          {/* ABOUT US SECTION */}
          {activeTab === 'About Us' && (
            <form onSubmit={handleSaveChanges} className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">About Us</h2>
                <p className="text-xs text-[#7F8C7D]">Tell your customers about SEAN SKIN's story and goals.</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Brand History</label>
                  <textarea
                    rows="4"
                    value={contentData.about.history}
                    onChange={(e) => handleChange('about', 'history', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#7F8C7D] mb-1.5">Brand Vision</label>
                  <textarea
                    rows="3"
                    value={contentData.about.vision}
                    onChange={(e) => handleChange('about', 'vision', e.target.value)}
                    className="w-full bg-[#FBF9F5] border border-[#E5DFD5] px-4 py-2.5 rounded-xl text-sm text-[#2D312E] focus:outline-none focus:ring-2 focus:ring-[#2D312E]"
                  ></textarea>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E5DFD5]">
                <button type="submit" className="bg-[#2D312E] hover:bg-[#404640] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition cursor-pointer">Save About Us</button>
              </div>
            </form>
          )}

          {/* CUSTOMER REVIEWS */}
          {activeTab === 'Reviews' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h2 className="text-xl font-bold text-[#2D312E] mb-1">Customer Reviews</h2>
                <p className="text-xs text-[#7F8C7D]">Manage and delete customer feedback displayed on the website.</p>
              </div>

              <div className="space-y-3 mt-4">
                {reviews.map(review => (
                  <div key={review.id} className="flex justify-between items-start bg-[#FBF9F5] p-4 rounded-xl border border-[#E5DFD5] shadow-xs">
                    <div>
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="font-bold text-sm text-[#2D312E]">{review.name}</span>
                        <StarRating rating={review.stars} />
                      </div>
                      <p className="text-sm text-[#7F8C7D]">"{review.comment}"</p>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      className="text-rose-600 hover:text-rose-800 text-xs font-bold px-2.5 py-1 bg-rose-100/80 rounded-lg cursor-pointer transition"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ContentManagement;