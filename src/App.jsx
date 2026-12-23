import './App.css';
import { useState } from 'react';

function App(){
  const [formData,setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword : '',
    course : '',
    gender : '',
    terms : false

  });

  const [submittedData,setsubmittedData] = useState(null);

  const handleChange = (e) =>{
    const{name,value,type,checked} = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) =>{
    e.preventDefault();

    if(
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.course ||
      !formData.gender
    ){
      alert('Please fill in all the feilds.');
      return;
    }

    if (formData.password !== formData.confirmPassword){
      alert('Password do not match!');
      return;
    }

    if(!formData.terms){
      alert('Please accept the Terms and Conditions.');
      return;
    }

    setsubmittedData(formData);

    console.log('Student Details:', formData);
    
  };
  return(
    <div className="registration-container">
      <h1>Student Registration Form</h1>
      <p>Please fill in your details to register</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            />
          
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            type="password"
            name='password'
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            />
        </div>

        <div className="input-group">

          <label>Confirm Password</label>

          <input
            type="password"
            name='confirmPassword'
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
          />

        </div>

        <div className="input-group">
          <label>Select Course</label>
          <select
            name='course'
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Choose your course</option>
            <option value="react">React JS</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="datascience">Data Science</option>
          </select>
        </div>

        <div className='input-group'>
          <label >Gender</label>
          <div>
            <input 
              type="radio" 
              id="male" 
              name='gender' 
              value="male"
              checked={formData.gender === 'male'}
              onChange={handleChange}
              />
            <label htmlFor="male">Male</label>

            <input 
              type="radio" 
              id="female" 
              name='gender' 
              value="female" 
              checked = {formData.gender === 'female'}
              onChange={handleChange}
              />
            <label htmlFor="female">Female</label>

            <input 
              type="radio" 
              id="other" 
              name='gender' 
              value="other" 
              checked = {formData.gender === 'other'}
              onChange={handleChange}
              />
            <label htmlFor="other">Other</label>
          </div>
        </div>

        <div className='input-group'>
          <input 
            type="checkbox" 
            id='terms' 
            name='terms'
            checked = {formData.terms}
            onChange={handleChange}
            />

          <label htmlFor="terms">
            I agree to the terms and Conditions
          </label>
        </div>

        <button type="submit" className="register-btn">
          Register
        </button>
      </form>

        {submittedData && (
          <div className='success-manage'>
            <h2>Registration Successful!</h2>

            <p><strong>Name:</strong>{submittedData.fullName}</p>
            <p><strong>Email:</strong>{submittedData.email}</p>
            <p><strong>Course:</strong>{submittedData.course}</p>
            <p><strong>Gender:</strong>{submittedData.gender}</p>
          </div>
        )}
    </div>
  );
}

export default App;