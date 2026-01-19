
import React, { useState } from 'react';
import { Pet, ApplicationData } from '../types';
import { api } from '../src/services/api';

interface WizardProps {
  pet: Pet;
  data: ApplicationData;
  setData: React.Dispatch<React.SetStateAction<ApplicationData>>;
  onCancel: () => void;
  onComplete: () => void;
}

const ApplicationWizard: React.FC<WizardProps> = ({ pet, data, setData, onCancel, onComplete }) => {
  const [step, setStep] = useState(1);

  const nextStep = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit application
      const success = await api.submitApplication(pet.id, data);
      if (success) {
        onComplete();
      } else {
        alert('Failed to submit application. Please try again.');
      }
    }
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else onCancel();
    window.scrollTo(0, 0);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <section>
              <h1 className="text-3xl font-extrabold tracking-tight mb-3">Basic Information</h1>
              <p className="text-base text-[#7c6f64] dark:text-[#c4bdb7]">Let's start with some details about you and your home.</p>
            </section>
            <div className="space-y-5">
              <div className="group">
                <label className="block text-[13px] font-bold text-[#867365] dark:text-[#a8988d] mb-2 px-1">Full Name</label>
                <input
                  className="w-full h-14 bg-white dark:bg-[#35302b] border-2 border-[#ede9e6] dark:border-[#453f3a] rounded-2xl px-5 focus:border-primary focus:ring-0 text-base shadow-sm"
                  placeholder="Enter your legal full name"
                  value={data.fullName}
                  onChange={(e) => setData({ ...data, fullName: e.target.value })}
                />
              </div>
              <div className="group">
                <label className="block text-[13px] font-bold text-[#867365] dark:text-[#a8988d] mb-2 px-1">Phone Number</label>
                <input
                  className="w-full h-14 bg-white dark:bg-[#35302b] border-2 border-[#ede9e6] dark:border-[#453f3a] rounded-2xl px-5 focus:border-primary focus:ring-0 text-base shadow-sm"
                  placeholder="e.g. +1 (555) 000-0000"
                  value={data.phone}
                  onChange={(e) => setData({ ...data, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-sm font-extrabold text-[#5e544d] uppercase tracking-wider mb-4">Living Situation</h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setData({ ...data, livingSituation: 'Apartment' })}
                  className={`flex flex-col items-center justify-center p-6 border-2 rounded-2xl transition-all ${data.livingSituation === 'Apartment' ? 'border-primary bg-primary/10' : 'border-[#ede9e6] bg-white dark:bg-[#35302b]'}`}
                >
                  <span className={`material-symbols-outlined text-3xl mb-3 ${data.livingSituation === 'Apartment' ? 'text-primary' : 'text-[#7c6f64]'}`}>apartment</span>
                  <span className={`font-bold text-sm ${data.livingSituation === 'Apartment' ? 'text-primary' : ''}`}>Apartment</span>
                </button>
                <button
                  onClick={() => setData({ ...data, livingSituation: 'House' })}
                  className={`flex flex-col items-center justify-center p-6 border-2 rounded-2xl transition-all ${data.livingSituation === 'House' ? 'border-primary bg-primary/10' : 'border-[#ede9e6] bg-white dark:bg-[#35302b]'}`}
                >
                  <span className={`material-symbols-outlined text-3xl mb-3 ${data.livingSituation === 'House' ? 'text-primary' : 'text-[#7c6f64]'}`}>home</span>
                  <span className={`font-bold text-sm ${data.livingSituation === 'House' ? 'text-primary' : ''}`}>House</span>
                </button>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <section>
              <h1 className="text-3xl font-extrabold tracking-tight mb-3">Your Lifestyle</h1>
              <p className="text-base text-[#7c6f64] dark:text-[#c4bdb7]">This helps us find a pet that fits perfectly into your daily routine.</p>
            </section>
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <label className="block text-[13px] font-bold text-[#867365]">Hours pet will be alone daily</label>
                  <span className="text-lg font-extrabold text-primary">{data.hoursAlone} Hours</span>
                </div>
                <input
                  type="range" min="0" max="12" step="1"
                  value={data.hoursAlone}
                  onChange={(e) => setData({ ...data, hoursAlone: parseInt(e.target.value) })}
                  className="w-full h-2 bg-[#ede9e6] rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-white border-2 border-[#ede9e6] rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><span className="material-symbols-outlined text-primary">pets</span></div>
                    <div><p className="font-bold text-sm">Other pets?</p></div>
                  </div>
                  <button onClick={() => setData({ ...data, hasOtherPets: !data.hasOtherPets })} className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${data.hasOtherPets ? 'bg-primary' : 'bg-[#ede9e6]'}`}>
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${data.hasOtherPets ? 'translate-x-6' : 'translate-x-1'}`}></span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-5 bg-white border-2 border-[#ede9e6] rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><span className="material-symbols-outlined text-primary">child_care</span></div>
                    <div><p className="font-bold text-sm">Children?</p></div>
                  </div>
                  <button onClick={() => setData({ ...data, hasChildren: !data.hasChildren })} className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${data.hasChildren ? 'bg-primary' : 'bg-[#ede9e6]'}`}>
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${data.hasChildren ? 'translate-x-6' : 'translate-x-1'}`}></span>
                  </button>
                </div>
              </div>
              <div className="group">
                <label className="block text-[13px] font-bold text-[#867365] mb-2 px-1">Pet Experience</label>
                <textarea
                  className="w-full bg-white border-2 border-[#ede9e6] rounded-2xl px-5 py-4 focus:border-primary focus:ring-0 text-base shadow-sm resize-none"
                  rows={4}
                  placeholder="Describe your previous experience..."
                  value={data.experience}
                  onChange={(e) => setData({ ...data, experience: e.target.value })}
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <section>
              <h1 className="text-3xl font-extrabold tracking-tight mb-3">Review & Submit</h1>
              <p className="text-base text-[#7c6f64] dark:text-[#c4bdb7]">Please double-check your application details.</p>
            </section>
            <div className="bg-white dark:bg-[#35302b] rounded-2xl p-5 border-2 border-[#ede9e6] dark:border-[#453f3a] space-y-4">
              <div className="flex justify-between items-center pb-2 border-b">
                <h3 className="font-bold text-sm uppercase text-[#867365]">Applicant Profile</h3>
                <button onClick={() => setStep(1)} className="text-primary text-xs font-bold">Edit</button>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-[11px] font-bold text-[#867365] uppercase">Full Name</p><p>{data.fullName || 'Sarah Jenkins'}</p></div>
                <div><p className="text-[11px] font-bold text-[#867365] uppercase">Living Status</p><p>{data.livingSituation}</p></div>
                <div><p className="text-[11px] font-bold text-[#867365] uppercase">Pet Interest</p><p>{pet.name}</p></div>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { key: 'checkins', label: 'Regular Check-ins', sub: 'I agree to occasional wellness check-ins.' },
                { key: 'medical', label: 'Medical Care Promise', sub: 'I promise to provide necessary vaccinations.' },
                { key: 'fees', label: 'Adoption Fee Agreement', sub: 'I understand there is a $250 adoption fee.' }
              ].map((term) => (
                <label key={term.key} className="flex items-start gap-4 p-4 bg-white border-2 border-[#ede9e6] rounded-2xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(data.terms as any)[term.key]}
                    onChange={(e) => setData({ ...data, terms: { ...data.terms, [term.key]: e.target.checked } })}
                    className="mt-1 h-6 w-6 rounded border-2 border-[#ede9e6] text-primary focus:ring-primary"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-bold">{term.label}</p>
                    <p className="text-[12px] text-[#7c6f64]">{term.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-lg px-4 pt-4 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevStep} className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-[#ede9e6]">
            <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
          </button>
          <div className="font-bold text-sm">Step {step} of 3</div>
          <button className="text-sm font-bold text-primary">Save Draft</button>
        </div>
        <div className="px-2">
          <div className="relative flex items-center justify-between">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#f0edea] -translate-y-1/2"></div>
            <div className={`absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 transition-all duration-500`} style={{ width: `${(step / 3) * 100}%` }}></div>
            {[1, 2, 3].map((s) => (
              <div key={s} className="relative flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-4 border-background-light z-10 transition-colors ${s <= step ? 'bg-primary text-white' : 'bg-[#f0edea] text-[#7c6f64]'}`}>
                  {s < step ? <span className="material-symbols-outlined text-sm font-bold">check</span> : s}
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 py-4 max-w-md mx-auto w-full">
        {renderStep()}
      </main>

      <footer className="sticky bottom-0 bg-background-light/90 backdrop-blur-lg px-5 pt-4 pb-10">
        <button
          onClick={nextStep}
          className="w-full bg-primary hover:bg-primary/90 text-white font-extrabold h-16 rounded-2xl shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-3 text-lg"
        >
          <span>{step === 3 ? 'Submit Application' : 'Next Step'}</span>
          <span className="material-symbols-outlined font-bold">{step === 3 ? 'send' : 'arrow_forward'}</span>
        </button>
      </footer>
    </div>
  );
};

export default ApplicationWizard;
