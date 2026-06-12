export default function Index() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 bg-asclepio-gradient">
      {/* Main Card */}
      <div className="w-full max-w-[658px] rounded-2xl border border-[#A4F4CF] bg-white/75 shadow-xl backdrop-blur-sm flex flex-col items-center gap-8 sm:gap-10 px-6 py-10 sm:px-12 sm:py-12">

        {/* Header: Logo + Banner */}
        <div className="flex flex-col items-center gap-8 sm:gap-10 w-full">
          {/* Logo */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/3d89ad90c89d42396e2b0871b3162bedd1a7e94d?width=748"
            alt="Asclepio Enfermería Domiciliaria"
            className="w-full max-w-[374px] h-auto"
          />

          {/* Announcement Banner */}
          <div className="w-full rounded-[14px] border-2 border-[#FDC700] bg-[#A4F4CF] flex items-center justify-center px-4 py-4 min-h-[68px]">
            <p className="text-black text-center font-bold text-base leading-6">
              Sitio Web en Construcción
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col items-center gap-3 w-full max-w-[539px] text-center">
          <h1 className="text-black font-bold text-2xl leading-8 w-full">
            Próximamente
          </h1>
          <p className="text-[#4A5565] text-base leading-[26px] font-normal w-full">
            Estamos trabajando en nuestra nueva plataforma digital para ofrecerte
            servicios de salud a domicilio con la mas alta calidad y profesionalismo.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 w-full max-w-[579px]">
          {/* Card 1 - Personal Certificado */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-[10px] border border-[#A4F4CF] bg-card-gradient p-4 min-h-[132px]">
            <svg width="24" height="30" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <path d="M18.3333 6.66667C18.3333 8.43478 17.631 10.1305 16.3807 11.3807C15.1305 12.631 13.4348 13.3333 11.6667 13.3333C9.89856 13.3333 8.20286 12.631 6.95262 11.3807C5.70238 10.1305 5 8.43478 5 6.66667C5 4.89856 5.70238 3.20286 6.95262 1.95262C8.20286 0.702379 9.89856 0 11.6667 0C13.4348 0 15.1305 0.702379 16.3807 1.95262C17.631 3.20286 18.3333 4.89856 18.3333 6.66667ZM11.6667 18.3333C8.57247 18.3333 5.60501 19.5625 3.41709 21.7504C1.22916 23.9383 0 26.9058 0 30H23.3333C23.3333 26.9058 22.1042 23.9383 19.9162 21.7504C17.7283 19.5625 14.7609 18.3333 11.6667 18.3333Z" stroke="#009966" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="flex flex-col items-center gap-0.5 w-full">
              <p className="text-black font-bold text-sm leading-5 text-center w-full">Personal Certificado</p>
              <p className="text-[#4A5565] font-normal text-xs leading-4 text-center w-full">Enfermeros profecionales</p>
            </div>
          </div>

          {/* Card 2 - A Domicilio */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-[10px] border border-[#A4F4CF] bg-card-gradient p-4 min-h-[132px]">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <path d="M0 15L3.33333 11.6667M3.33333 11.6667L15 0L26.6667 11.6667M3.33333 11.6667V28.3333C3.33333 28.7754 3.50893 29.1993 3.82149 29.5118C4.13405 29.8244 4.55797 30 5 30H10M26.6667 11.6667L30 15M26.6667 11.6667V28.3333C26.6667 28.7754 26.4911 29.1993 26.1785 29.5118C25.866 29.8244 25.442 30 25 30H20M10 30C10.442 30 10.866 29.8244 11.1785 29.5118C11.4911 29.1993 11.6667 28.7754 11.6667 28.3333V21.6667C11.6667 21.2246 11.8423 20.8007 12.1548 20.4882C12.4674 20.1756 12.8913 20 13.3333 20H16.6667C17.1087 20 17.5326 20.1756 17.8452 20.4882C18.1577 20.8007 18.3333 21.2246 18.3333 21.6667V28.3333C18.3333 28.7754 18.5089 29.1993 18.8215 29.5118C19.134 29.8244 19.558 30 20 30M10 30H20" stroke="#009966" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="flex flex-col items-center gap-0.5 w-full">
              <p className="text-black font-bold text-sm leading-5 text-center w-full">A Domicilio</p>
              <p className="text-[#4A5565] font-normal text-xs leading-4 text-center w-full">En tu hogar</p>
            </div>
          </div>

          {/* Card 3 - Servicios Completos */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-[10px] border border-[#A4F4CF] bg-card-gradient p-4 min-h-[132px]">
            <svg width="24" height="30" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <path d="M6.66667 3.33333H3.33333C2.44928 3.33333 1.60143 3.68452 0.976311 4.30964C0.351189 4.93477 0 5.78261 0 6.66667V26.6667C0 27.5507 0.351189 28.3986 0.976311 29.0237C1.60143 29.6488 2.44928 30 3.33333 30H20C20.8841 30 21.7319 29.6488 22.357 29.0237C22.9821 28.3986 23.3333 27.5507 23.3333 26.6667V6.66667C23.3333 5.78261 22.9821 4.93477 22.357 4.30964C21.7319 3.68452 20.8841 3.33333 20 3.33333H16.6667M6.66667 3.33333C6.66667 4.21739 7.01786 5.06523 7.64298 5.69036C8.2681 6.31548 9.11594 6.66667 10 6.66667H13.3333C14.2174 6.66667 15.0652 6.31548 15.6904 5.69036C16.3155 5.06523 16.6667 4.21739 16.6667 3.33333M6.66667 3.33333C6.66667 2.44928 7.01786 1.60143 7.64298 0.976311C8.2681 0.351189 9.11594 0 10 0H13.3333C14.2174 0 15.0652 0.351189 15.6904 0.976311C16.3155 1.60143 16.6667 2.44928 16.6667 3.33333M6.66667 18.3333L10 21.6667L16.6667 15" stroke="#009966" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="flex flex-col items-center gap-0.5 w-full">
              <p className="text-black font-bold text-sm leading-5 text-center w-full">Servicios Completos</p>
              <p className="text-[#4A5565] font-normal text-xs leading-4 text-center w-full">Atencion integral</p>
            </div>
          </div>

          {/* Card 4 - Atencion rapida */}
          <div className="flex flex-col items-center justify-center gap-4 rounded-[10px] border border-[#A4F4CF] bg-card-gradient p-4 min-h-[132px]">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
              <path d="M23.3333 6.66667H26.6667C27.5507 6.66667 28.3986 7.01786 29.0237 7.64298C29.6488 8.2681 30 9.11594 30 10V20C30 20.8841 29.6488 21.7319 29.0237 22.357C28.3986 22.9821 27.5507 23.3333 26.6667 23.3333H23.3333V30L16.6667 23.3333H10C9.56221 23.3338 9.12865 23.2477 8.72422 23.0801C8.31979 22.9125 7.95246 22.6667 7.64333 22.3567M7.64333 22.3567L13.3333 16.6667H20C20.8841 16.6667 21.7319 16.3155 22.357 15.6904C22.9821 15.0652 23.3333 14.2174 23.3333 13.3333V3.33333C23.3333 2.44928 22.9821 1.60143 22.357 0.976311C21.7319 0.351189 20.8841 0 20 0H3.33333C2.44928 0 1.60143 0.351189 0.976311 0.976311C0.351189 1.60143 0 2.44928 0 3.33333V13.3333C0 14.2174 0.351189 15.0652 0.976311 15.6904C1.60143 16.3155 2.44928 16.6667 3.33333 16.6667H6.66667V23.3333L7.64333 22.3567Z" stroke="#009966" strokeWidth="3.33333" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="flex flex-col items-center gap-0.5 w-full">
              <p className="text-black font-bold text-sm leading-5 text-center w-full">Atencion rapida</p>
              <p className="text-[#4A5565] font-normal text-xs leading-4 text-center w-full">Respuesta inmediata</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="https://links.mycrw.com/@asclepio"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 px-10 py-4 rounded-[14px] bg-cta-gradient shadow-cta font-bold text-white text-base leading-6 transition-opacity hover:opacity-90 active:opacity-80 no-underline"
        >
          <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 8H5.01M9 8H9.01M13 8H13.01M18 8C18 12.418 13.97 16 9 16C7.52864 16.005 6.07479 15.6808 4.745 15.051L0 16L1.395 12.28C0.512 11.042 0 9.574 0 8C0 3.582 4.03 0 9 0C13.97 0 18 3.582 18 8Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Contáctanos</span>
        </a>

        {/* Footer Links */}
        <div className="flex items-center justify-center gap-8 sm:gap-12 w-full text-sm font-medium text-black">
          <a
            href="https://asclepiosalud.com/terminos-servicio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#009966] transition-colors"
          >
            Terminos y Servicios
          </a>
          <a
            href="https://asclepiosalud.com/politica-datos"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#009966] transition-colors"
          >
            Política de Datos
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-center gap-2.5 mt-8">
        <span className="text-black font-semibold text-lg leading-[27px]">Pagina desarrollada por</span>
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/74224129dfc12d3fe007a9a1288f79081f41c171?width=172"
          alt="MyCRW"
          className="w-[86px] h-[38px] object-contain"
        />
      </div>
    </div>
  );
}
