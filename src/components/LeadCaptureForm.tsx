import React, { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';

export default function LeadCaptureForm() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    companyName: '',
    voivodeship: '',
    annualRevenue: '',
    industry: '',
    capitalRequired: '',
    useOfFunds: '',
    firstName: '',
    lastName: '',
    title: '',
    email: '',
    phone: ''
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Validation
  const isStep1Valid = formData.companyName.length > 2 && formData.voivodeship !== '' && formData.annualRevenue !== '' && formData.industry !== '';
  const isStep2Valid = formData.capitalRequired !== '' && formData.useOfFunds !== '';
  const isStep3Valid = formData.firstName.length > 1 && formData.lastName.length > 1 && formData.email.includes('@') && formData.phone.length > 7;

  const handleNext = () => {
    if (step === 1 && isStep1Valid) setStep(2);
    if (step === 2 && isStep2Valid) setStep(3);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStep3Valid) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/christian.art-high@outlook.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            _subject: `Nowy wniosek od ${formData.companyName}`,
            Imię: formData.firstName,
            Nazwisko: formData.lastName,
            Firma: formData.companyName,
            Stanowisko: formData.title,
            Email: formData.email,
            Telefon: formData.phone,
            Roczne_Przychody: formData.annualRevenue,
            Województwo: formData.voivodeship,
            Branża: formData.industry,
            Wymagany_Kapitał: formData.capitalRequired,
            Przeznaczenie_Środków: formData.useOfFunds
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        // Push event to dataLayer if it exists (for GTM)
        if (typeof window !== 'undefined' && (window as any).dataLayer) {
          (window as any).dataLayer.push({
            event: 'lead_form_submitted',
            companyIndustry: formData.industry,
            capitalRequired: formData.capitalRequired
          });
        }
      } else {
        console.error("Form submission failed");
        alert("Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Wystąpił błąd podczas wysyłania formularza. Spróbuj ponownie.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center shadow-xl border border-gray-100">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-3xl font-serif font-bold text-navy-900 mb-4">Wniosek został wysłany</h3>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Dziękujemy za zainteresowanie ART-WALL Credits. Nasz ekspert przeanalizuje Twoje zgłoszenie i skontaktuje się z Tobą w ciągu 24 godzin.
        </p>
        <button 
          onClick={() => {
            setIsSuccess(false);
            setStep(1);
            setFormData({
              companyName: '', voivodeship: '', annualRevenue: '', industry: '', capitalRequired: '', useOfFunds: '', firstName: '', lastName: '', title: '', email: '', phone: ''
            });
          }}
          className="px-8 py-3 text-sm font-semibold text-navy-900 bg-light-50 border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
        >
          Wyślij kolejny wniosek
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Progress Bar */}
      <div className="bg-light-50 px-8 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gold-500 rounded-full transition-all duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
          
          {[1, 2, 3].map((num) => (
            <div 
              key={num} 
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
                step >= num ? 'bg-gold-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step > num ? <Check className="w-4 h-4" /> : num}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <span>Firma</span>
          <span>Kapitał</span>
          <span>Kontakt</span>
        </div>
      </div>

      {/* Form Content */}
      <div className="p-8 md:p-10">
        <form onSubmit={handleSubmit}>
          
          {/* Step 1: Company Info */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-2xl font-serif font-bold text-navy-900 mb-6">Informacje o firmie</h3>
              
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Pełna nazwa firmy</label>
                <input 
                  type="text" 
                  value={formData.companyName}
                  onChange={(e) => updateForm('companyName', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  placeholder="np. Nexus Logistics Sp. z o.o."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Województwo</label>
                <select 
                  value={formData.voivodeship}
                  onChange={(e) => updateForm('voivodeship', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Wybierz województwo</option>
                  <option value="dolnośląskie">dolnośląskie</option>
                  <option value="kujawsko-pomorskie">kujawsko-pomorskie</option>
                  <option value="lubelskie">lubelskie</option>
                  <option value="lubuskie">lubuskie</option>
                  <option value="łódzkie">łódzkie</option>
                  <option value="małopolskie">małopolskie</option>
                  <option value="mazowieckie">mazowieckie</option>
                  <option value="opolskie">opolskie</option>
                  <option value="podkarpackie">podkarpackie</option>
                  <option value="podlaskie">podlaskie</option>
                  <option value="pomorskie">pomorskie</option>
                  <option value="śląskie">śląskie</option>
                  <option value="świętokrzyskie">świętokrzyskie</option>
                  <option value="warmińsko-mazurskie">warmińsko-mazurskie</option>
                  <option value="wielkopolskie">wielkopolskie</option>
                  <option value="zachodniopomorskie">zachodniopomorskie</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Roczne przychody</label>
                <select 
                  value={formData.annualRevenue}
                  onChange={(e) => updateForm('annualRevenue', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Wybierz przedział przychodów</option>
                  <option value="1M-5M">1 mln PLN - 5 mln PLN</option>
                  <option value="5M-20M">5 mln PLN - 20 mln PLN</option>
                  <option value="20M-50M">20 mln PLN - 50 mln PLN</option>
                  <option value="50M+">50 mln PLN+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Branża</label>
                <select 
                  value={formData.industry}
                  onChange={(e) => updateForm('industry', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Wybierz główną branżę</option>
                  <option value="Technology">Technologia / SaaS</option>
                  <option value="Manufacturing">Produkcja</option>
                  <option value="Healthcare">Ochrona Zdrowia</option>
                  <option value="Logistics">Logistyka / Łańcuch Dostaw</option>
                  <option value="Other">Inne</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Capital Needs */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-2xl font-serif font-bold text-navy-900 mb-6">Potrzeby finansowe</h3>
              
              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Potrzebna kwota</label>
                <select 
                  value={formData.capitalRequired}
                  onChange={(e) => updateForm('capitalRequired', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Wybierz kwotę</option>
                  <option value="500K-2M">500 tys. PLN - 2 mln PLN</option>
                  <option value="2M-10M">2 mln PLN - 10 mln PLN</option>
                  <option value="10M-50M">10 mln PLN - 50 mln PLN</option>
                  <option value="50M+">50 mln PLN+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Na co przeznaczysz środki?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Zakup innej firmy', 'Sprzęt i maszyny', 'Bieżące wydatki', 'Nieruchomości', 'Spłata innych kredytów', 'Inny cel'].map((use) => (
                    <div 
                      key={use}
                      onClick={() => updateForm('useOfFunds', use)}
                      className={`px-4 py-3 rounded-xl border cursor-pointer transition-all text-sm font-medium ${
                        formData.useOfFunds === use 
                          ? 'bg-navy-900 border-navy-900 text-white' 
                          : 'bg-light-50 border-gray-200 text-navy-900 hover:border-gold-500'
                      }`}
                    >
                      {use}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Contact Info */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-2xl font-serif font-bold text-navy-900 mb-6">Dane kontaktowe</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-2">Imię</label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => updateForm('firstName', e.target.value)}
                    className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy-900 mb-2">Nazwisko</label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => updateForm('lastName', e.target.value)}
                    className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Stanowisko</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => updateForm('title', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  placeholder="np. CFO, CEO, Dyrektor Finansowy"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Służbowy e-mail</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => updateForm('email', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                  placeholder="imie@firma.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-navy-900 mb-2">Numer telefonu</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-light-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-10 flex items-center justify-between pt-6 border-t border-gray-100">
            {step > 1 ? (
              <button 
                type="button" 
                onClick={handleBack}
                className="flex items-center text-sm font-semibold text-gray-500 hover:text-navy-900 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Wstecz
              </button>
            ) : (
              <div></div> // Empty div to maintain flex-between alignment
            )}

            {step < 3 ? (
              <button 
                type="button" 
                onClick={handleNext}
                disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
                className="flex items-center px-6 py-3 text-sm font-semibold text-white bg-navy-900 rounded-full hover:bg-navy-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Dalej
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            ) : (
              <button 
                type="submit" 
                disabled={!isStep3Valid || isSubmitting}
                className="flex items-center px-8 py-3 text-sm font-semibold text-navy-900 bg-gold-500 rounded-full hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Wysyłanie...
                  </>
                ) : (
                  'Wyślij wniosek'
                )}
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}
