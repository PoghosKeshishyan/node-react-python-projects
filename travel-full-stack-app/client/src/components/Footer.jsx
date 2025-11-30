import { Link } from 'react-router-dom';

export function Footer({ footer }) {
  return (
    <footer>
      {
        footer.map(item => (
          <div key={item.id} className='item'>
            <h3>{item.title}</h3>

            {
              item.links.split('/').map(link => (
                <Link to='/' key={link}>{link}</Link>
              ))
            }
          </div>
        ))
      }
    </footer>
  );
}