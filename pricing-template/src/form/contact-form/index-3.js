import React, { useState } from 'react';
import { useFormik } from 'formik';
import { ContactFormSchema } from '../schemas';
import { Col, Row } from 'react-bootstrap';
import ReCAPTCHA from 'react-google-recaptcha';
import '../form.scss';

const initialValues = {
  Username: '',
  Email: '',
  PhoneNumber: '',
  Subject: '',
  Message: '',
};

function ContactForm3(props) {
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isSubmitting,
  } = useFormik({
    initialValues: initialValues,
    validationSchema: ContactFormSchema,
    onSubmit: (values, action) => {
      if (!captchaVerified) {
        alert('Please complete the CAPTCHA');
        return;
      }
      console.log(values);
      action.resetForm();
    },
  });

  const onCaptchaChange = (value) => {
    if (value) {
      setCaptchaVerified(true);
    }
  };

  return (
    <div className={`contact-form ${props.className || ''}`}>
      {props?.formtitle && (
        <h5 className={`contact-form-title ${props.formtitleclass || ''}`}>
          {props.formtitle}
        </h5>
      )}
      {props?.formdescription && <p>{props.formdescription}</p>}
      <form className="pgs-form" onSubmit={handleSubmit}>
        <Row className="row-gap">
          <Col lg={6}>
            <div className="input-control">
              <input
                type="text"
                autoComplete="off"
                name="Username"
                id="name"
                value={values.Username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Nombre*"
              />
              {errors.Username && touched.Username ? (
                <p className="error">{errors.Username}</p>
              ) : null}
            </div>
          </Col>
          <Col lg={6}>
            <div className="input-control">
              <input
                type="email"
                name="Email"
                value={values.Email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Correo*"
              />
              {errors.Email && touched.Email ? (
                <p className="error">{errors.Email}</p>
              ) : null}
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-control">
              <textarea
                rows={5}
                name="Message"
                value={values.Message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Comentario*"
              />
              {errors.Message && touched.Message ? (
                <p className="error">{errors.Message}</p>
              ) : null}
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-control">
              <ReCAPTCHA
                sitekey="TU_CLAVE_DE_SITIO" // Reemplaza con tu clave de sitio de Google reCAPTCHA
                onChange={onCaptchaChange}
              />
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-control">
              <button
                className="button red"
                disabled={isSubmitting || !captchaVerified}
                type="submit"
              >
                Enviar
              </button>
            </div>
          </Col>
        </Row>
      </form>
    </div>
  );
}

export default ContactForm3;
