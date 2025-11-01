export type TeacherItem = {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
  experience: number;
  photo?: string;
};


export type SearchResultItem = {
  id: string;
  label: string;   // ekranda görünen ana başlık
  type: string;    // "Sınav", "Sınıf", "Öğretmen", "Öğrenci" gibi
  href: string;    // tıklayınca gidilecek sayfa
  meta?: string;   // ufak ek bilgi: sınıf, öğretmen, tarih vs
  extra?: string; 
};
