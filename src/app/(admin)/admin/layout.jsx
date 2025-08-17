export default function AdminLayout({ children }) {
  return (
   <div>
     {/* No site header/footer */}
        <header>Admin Header</header>
       
        {children}
        <footer>Admin Footer</footer>
   </div>
       
     
  );
}
