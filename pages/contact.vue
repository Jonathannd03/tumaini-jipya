<template>
  <div>
    <UiPageHero
      :title="$t('contact.title')"
      :description="$t('contact.description')"
    />

    <section class="section--s">
      <div class="container">
        <div class="grid-12 gap-y-12">
          <!-- How to reach us: a ruled list, then the social links as plain text -->
          <div class="col-span-12 flex flex-col gap-12 lg:col-span-4">
            <dl class="ruled">
              <div v-for="(contact, idx) in contactMethods" :key="idx" class="contact-row">
                <dt class="text-sm text-muted">{{ $t(contact.titleKey) }}</dt>
                <dd class="mt-1">
                  <a v-if="contact.link !== '#'" :href="contact.link" class="link contact-row__value">
                    {{ contact.value }}
                  </a>
                  <span v-else class="contact-row__value font-semibold text-ink">{{ contact.value }}</span>
                  <p v-if="contact.subtextKey" class="mt-1 text-sm text-muted">{{ $t(contact.subtextKey) }}</p>
                </dd>
              </div>
            </dl>

            <div>
              <h2 class="contact-subhead">{{ $t('contact.social') }}</h2>
              <ul class="social-list mt-4">
                <li v-for="(social, idx) in socialLinks" :key="idx">
                  <a :href="social.url" class="link social-list__link">{{ social.name }}</a>
                </li>
              </ul>
            </div>
          </div>

          <!-- The form -->
          <div class="well contact-form col-span-12 lg:col-span-7 lg:col-start-6">
            <h2 class="contact-subhead">{{ $t('contact.form.send') }}</h2>

            <form class="mt-8 flex flex-col gap-2" @submit.prevent="handleSubmit">
              <!-- Name -->
              <div>
                <label for="name" class="field-label">
                  {{ $t('contact.form.name') }} *
                </label>
                <input
                  type="text"
                  id="name"
                  v-model="formData.name"
                  @blur="validateName"
                  @input="formErrors.name = ''"
                  required
                  autocomplete="name"
                  class="field"
                  :aria-invalid="formErrors.name ? 'true' : 'false'"
                  aria-describedby="name-error"
                  placeholder="Ihr vollständiger Name"
                />
                <p id="name-error" class="field-help">{{ formErrors.name }}</p>
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="field-label">
                  {{ $t('contact.form.email') }} *
                </label>
                <input
                  type="email"
                  id="email"
                  v-model="formData.email"
                  @blur="validateEmail"
                  @input="formErrors.email = ''"
                  required
                  autocomplete="email"
                  class="field"
                  :aria-invalid="formErrors.email ? 'true' : 'false'"
                  aria-describedby="email-error"
                  placeholder="ihre@email.de"
                />
                <p id="email-error" class="field-help">{{ formErrors.email }}</p>
              </div>

              <!-- Phone -->
              <div>
                <label for="phone" class="field-label">
                  {{ $t('contact.form.phone') }}
                </label>
                <input
                  type="tel"
                  id="phone"
                  v-model="formData.phone"
                  autocomplete="tel"
                  class="field"
                  placeholder="+49 …"
                />
                <p class="field-help" aria-hidden="true"></p>
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="field-label">
                  {{ $t('contact.form.subject') }} *
                </label>
                <select
                  id="subject"
                  v-model="formData.subject"
                  @blur="validateSubject"
                  @change="formErrors.subject = ''"
                  required
                  class="field"
                  :aria-invalid="formErrors.subject ? 'true' : 'false'"
                  aria-describedby="subject-error"
                >
                  <option value="">{{ $t('contact.form.subjects.select') }}</option>
                  <option value="spende">{{ $t('contact.form.subjects.donation') }}</option>
                  <option value="mitgliedschaft">{{ $t('contact.form.subjects.membership') }}</option>
                  <option value="ehrenamt">{{ $t('contact.form.subjects.volunteer') }}</option>
                  <option value="partnerschaft">{{ $t('contact.form.subjects.partnership') }}</option>
                  <option value="allgemein">{{ $t('contact.form.subjects.general') }}</option>
                  <option value="sonstiges">{{ $t('contact.form.subjects.other') }}</option>
                </select>
                <p id="subject-error" class="field-help">{{ formErrors.subject }}</p>
              </div>

              <!-- Message -->
              <div>
                <label for="message" class="field-label">
                  {{ $t('contact.form.message') }} *
                </label>
                <textarea
                  id="message"
                  v-model="formData.message"
                  @blur="validateMessage"
                  @input="formErrors.message = ''"
                  required
                  rows="5"
                  class="field field--area"
                  :aria-invalid="formErrors.message ? 'true' : 'false'"
                  aria-describedby="message-error"
                  placeholder="Ihre Nachricht an uns..."
                ></textarea>
                <p id="message-error" class="field-help">{{ formErrors.message }}</p>
              </div>

              <!-- Privacy Checkbox -->
              <div>
                <div class="consent">
                  <input
                    type="checkbox"
                    id="privacy"
                    v-model="formData.privacy"
                    @change="formErrors.privacy = ''"
                    required
                    class="consent__box"
                    :aria-invalid="formErrors.privacy ? 'true' : 'false'"
                    aria-describedby="privacy-error"
                  />
                  <label for="privacy" class="consent__label text-sm text-ink-2">
                    {{ $t('contact.form.privacy') }}
                  </label>
                </div>
                <p id="privacy-error" class="field-help">{{ formErrors.privacy }}</p>
              </div>

              <!-- Submit Button -->
              <div class="mt-4">
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  :aria-busy="isSubmitting ? 'true' : 'false'"
                  class="btn w-full whitespace-nowrap sm:w-auto"
                >
                  <span v-if="!isSubmitting">{{ $t('contact.form.send') }}</span>
                  <span v-else class="flex items-center justify-center gap-2">
                    <svg class="motion-safe:animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {{ $t('contact.form.sending') }}
                  </span>
                </button>
              </div>

              <!-- Success Message -->
              <p v-if="submitSuccess" role="status" class="form-note text-success">
                <svg class="form-note__icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{{ $t('contact.form.success') }}</span>
              </p>

              <!-- Error Message -->
              <p v-if="submitError" role="alert" class="form-note text-error">
                <svg class="form-note__icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v5m0 3.5h.01M12 21a9 9 0 100-18 9 9 0 000 18z" />
                </svg>
                <span>{{ submitError }}</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';

  const { CONTACT_INFO, ORGANIZATION } = useConstants();
  const isSubmitting = ref(false);
  const submitSuccess = ref(false);
  const submitError = ref('');

  const formData = reactive({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    privacy: false
  });

  const formErrors = reactive({
    name: '',
    email: '',
    subject: '',
    message: '',
    privacy: ''
  });

  // Validation functions
  const validateName = () => {
    if (!formData.name.trim()) {
      formErrors.name = 'Name ist erforderlich';
      return false;
    }
    if (formData.name.trim().length < 2) {
      formErrors.name = 'Name muss mindestens 2 Zeichen lang sein';
      return false;
    }
    formErrors.name = '';
    return true;
  };

  const validateEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      formErrors.email = 'E-Mail ist erforderlich';
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      formErrors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein';
      return false;
    }
    formErrors.email = '';
    return true;
  };

  const validateSubject = () => {
    if (!formData.subject) {
      formErrors.subject = 'Bitte wählen Sie einen Betreff';
      return false;
    }
    formErrors.subject = '';
    return true;
  };

  const validateMessage = () => {
    if (!formData.message.trim()) {
      formErrors.message = 'Nachricht ist erforderlich';
      return false;
    }
    if (formData.message.trim().length < 10) {
      formErrors.message = 'Nachricht muss mindestens 10 Zeichen lang sein';
      return false;
    }
    formErrors.message = '';
    return true;
  };

  const validatePrivacy = () => {
    if (!formData.privacy) {
      formErrors.privacy = 'Sie müssen den Datenschutzbestimmungen zustimmen';
      return false;
    }
    formErrors.privacy = '';
    return true;
  };

  const validateForm = () => {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    const isPrivacyValid = validatePrivacy();

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid && isPrivacyValid;
  };
  
  const contactMethods = [
    {
      titleKey: 'contact.info.email',
      value: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`,
      subtextKey: 'contact.info.emailResponse'
    },
    // TODO: Re-add a phone contact method once the Verein has an official phone number
    // (the previous entry showed a fake placeholder number)
    {
      titleKey: 'contact.info.address',
      value: `${ORGANIZATION.name}, ${CONTACT_INFO.address.city}`,
      link: '#',
      subtextKey: 'contact.info.visitByAppointment'
    }
  ];
  
  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://facebook.com/tumainijipya'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/tumaini_jipya_e.v?igsh=N2hteDh1aXgxNGky&utm_source=qr'
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/tumainijipya'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/tumainijipya'
    }
  ];
  
  const handleSubmit = async () => {
    // Reset error messages
    submitError.value = '';
    submitSuccess.value = false;

    // Validate form
    if (!validateForm()) {
      return;
    }

    isSubmitting.value = true;

    try {
      // Send form data to API
      const response = await $fetch('/api/contact', {
        method: 'POST',
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
      });

      // Show success message
      submitSuccess.value = true;

      // Reset form
      Object.keys(formData).forEach(key => {
        if (typeof formData[key] === 'boolean') {
          formData[key] = false;
        } else {
          formData[key] = '';
        }
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        submitSuccess.value = false;
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      submitError.value = error.data?.statusMessage || 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.';
    } finally {
      isSubmitting.value = false;
    }
  };
  </script>
<style scoped>
.contact-row {
  padding-block: var(--space-md);
}

.contact-row__value {
  font-size: var(--text-lg);
  overflow-wrap: anywhere;
}

.contact-subhead {
  font-size: var(--text-title);
  line-height: 1.2;
  overflow-wrap: break-word;
  min-width: 0;
}

.social-list {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-lg);
}

.social-list__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}

.social-list__link:active {
  color: var(--color-teal-deep);
}

.contact-form {
  padding: var(--space-xl);
}

input.field,
select.field {
  height: 48px;
  padding-block: 0;
}

.field--area {
  min-height: 9rem;
  resize: vertical;
}

.consent {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
}

.consent__box {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 2px 0 0;
  accent-color: var(--color-ink);
  cursor: pointer;
}

.consent__box:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.consent__box[aria-invalid="true"] {
  outline: 2px solid var(--color-error);
  outline-offset: 2px;
}

.consent__box:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.consent__label {
  max-width: 60ch;
  line-height: 1.5;
  cursor: pointer;
}

.form-note {
  display: flex;
  align-items: flex-start;
  gap: var(--space-xs);
  font-size: var(--text-sm);
  font-weight: 600;
}

.form-note__icon {
  flex: none;
  width: 20px;
  height: 20px;
}

@media (max-width: 40rem) {
  .contact-form {
    padding: var(--space-lg) var(--space-md);
  }
}
</style>
