export function AdminSidebar({ activeSection, handleActiveSection }) {
  const sections = [
    {
      id: 1, name: 'Header Content', url: 'header_content', lang_btn_show: false,
      fields: ['logo', 'menubar_icon_url', 'languages_icon_url', 'languages']
    },
    {
      id: 2, name: 'Navbar', url: 'navbar', lang_btn_show: true, 
      fields: ['lang', 'url', 'title']
    },
    {
      id: 3, name: 'Slider', url: 'slider', lang_btn_show: true,
      fields: ['lang', 'title', 'vid_url', 'descr', 'btn_text', 'btn_url']
    },
    {
      id: 31, name: 'Slider Controls', url: 'slider_control', lang_btn_show: false,
      fields: ['prev_btn_icon_url', 'next_btn_icon_url']
    },
    {
      id: 4, name: 'About Us Content', url: 'about_us_content', lang_btn_show: true,
      fields: ['lang', 'heading', 'vid_url', 'vid_text', 'sub_heading', 'descr', 'btn_text', 'btn_url']
    },
    {
      id: 5, name: 'Gallery Heading', url: 'gallery_heading', lang_btn_show: true,
      fields: ['lang', 'heading']
    },
    {
      id: 6, name: 'Gallery', url: 'gallery', lang_btn_show: true,
      fields: ['lang', 'discount', 'img_url', 'title', 'price']
    },
    {
      id: 7, name: 'Reviews Heading', url: 'reviews_heading', lang_btn_show: true,
      fields: ['lang', 'title']
    },
    {
      id: 8, name: 'Reviews', url: 'reviews', lang_btn_show: true,
      fields: ['lang', 'img_url', 'name', 'review']
    },
    {
      id: 9, name: 'Contact Us', url: 'contact_us_content', lang_btn_show: true,
      fields: [
        'lang',
        'heading',
        'img_url',
        'map_url',
        'map_text',
        'form_heading',
        'form_input_name_placeholder',
        'form_input_email_placeholder',
        'form_textarea_placeholder',
        'btn_text',
        'message_send_ok',
        'message_send_error'
      ]
    },
    {
      id: 10, name: 'Footer', url: 'footer', lang_btn_show: true,
      fields: ['lang', 'title', 'links']
    },
  ];

  return (
    <div className="AdminSidebar">
      <aside>
        {
          sections.map(item => (
            <button
              key={item.id}
              className={`admin-sidebar-btn ${item.id === activeSection.id ? 'active' : ''}`}
              onClick={() => handleActiveSection(item)}
            >
              {item.name}
            </button>
          ))
        }
      </aside>
    </div>
  );
}