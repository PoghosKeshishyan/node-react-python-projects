import { useState, useEffect } from "react";
import { AdminSidebar } from "../components/AdminSidebar";
import { AdminContent } from "../components/AdminContent";
import { AdminLoading } from "../components/AdminLoading";
import axios from '../../axios';

export function AdminDashboard() {
  const defaultSection = {
    id: 1, name: 'Header Content', url: 'header_content', lang_btn_show: false,
    fields: ['logo', 'menubar_icon_url', 'languages_icon_url', 'languages']
  };

  /* load data from session storage */
  const storedSection = sessionStorage.getItem('activeSection');
  const initialSection = storedSection ? JSON.parse(storedSection) : defaultSection;
  const [activeSection, setActiveSection] = useState(initialSection);

  /* load data from session database */
  const [data, setData] = useState(null);
  const [currentLangauage, setCurrentLanguage] = useState(sessionStorage.getItem('lang') || 'en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadingData = async () => {
      try {
        const response = await axios.get(`${activeSection.url}?lang=${currentLangauage}`);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadingData();
  }, [activeSection, currentLangauage]);

  const handleChangeLangauge = (lang) => {
    setCurrentLanguage(lang);
    sessionStorage.setItem('lang', lang);
  }

  const handleActiveSection = (item) => {
    setActiveSection(item);
    sessionStorage.setItem('activeSection', JSON.stringify(item));
  }

  return (
    <div className="AdminDashboard">
      {loading && <AdminLoading />}
      <AdminSidebar activeSection={activeSection} handleActiveSection={handleActiveSection} />
      {data && <AdminContent activeSection={activeSection} data={data} setData={setData} handleChangeLangauge={handleChangeLangauge} />}
    </div>
  );
}