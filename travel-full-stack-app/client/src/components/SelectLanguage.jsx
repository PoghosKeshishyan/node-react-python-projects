import { useState } from 'react'; 
 
export function SelectLanguage({ headerContent }) { 
    const [showLanguages, setShowLanguages] = useState(false); 
 
    const onChangeLanguage = (lang) => { 
        localStorage.setItem('lang', lang); 
        window.location.reload(); 
    } 
 
    return ( 
        <div  
          className='SelectLanguage' 
          onMouseEnter={() => setShowLanguages(true)} 
          onMouseLeave={() => setShowLanguages(false)} 
        > 
            <img  
              src={`${process.env.REACT_APP_BACKEND_URL}/${headerContent.languages_icon_url}`}  
              alt='languages_icon_url'  
            /> 
 
            <div className={`languages ${showLanguages ? 'active': ''}`}> 
                { 
                    headerContent.languages.split('/').map((lang, index) => ( 
                        <p key={index} onClick={() => onChangeLanguage(lang)}> 
                            {lang.toUpperCase()} 
                        </p> 
                    )) 
                } 
            </div> 
        </div> 
    );
}