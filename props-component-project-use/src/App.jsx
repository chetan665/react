import React from 'react';
import 'remixicon/fonts/remixicon.css';
import Card from './components/Card';
// import Prac from './components/Prac';

function App() {
  const jobs = [
    {
      logo: 'https://t3.ftcdn.net/jpg/03/88/07/84/240_F_388078454_mKtbdXYF9cyQovCCTsjqI0gbfu7gCcSp.jpg',
      name: 'Google',
      date: '2 days ago',
      job_title: 'Frontend Developer',
      job_time: 'Full Time',
      job_position: 'Senior Level',
      salary: '$150/hr',
      location: 'Bangalore',
    },
    {
      logo: 'https://i.pinimg.com/1200x/08/48/58/084858e17760cdcf8eccb77c6554f978.jpg',
      name: 'Microsoft',
      date: '1 week ago',
      job_title: 'Backend Developer',
      job_time: 'Full Time',
      job_position: 'Mid Level',
      salary: '$130/hr',
      location: 'Hyderabad',
    },
    {
      logo: 'https://i.pinimg.com/webp/736x/89/6c/5b/896c5bae8a9ef75618c6f6969a4248cd.webp',
      name: 'Amazon',
      date: '3 days ago',
      job_title: 'Full Stack Developer',
      job_time: 'Full Time',
      job_position: 'Senior Level',
      salary: '$140/hr',
      location: 'Delhi',
    },
    {
      logo: 'https://i.pinimg.com/1200x/80/14/ca/8014ca9f0a2e6a57afa2734b7f11453f.jpg',
      name: 'Meta',
      date: '5 days ago',
      job_title: 'React Developer',
      job_time: 'Remote',
      job_position: 'Junior Level',
      salary: '$110/hr',
      location: 'Remote',
    },
    {
      logo: 'https://i.pinimg.com/webp/1200x/73/a7/28/73a72898a5265702b913ff227b8a0204.webp',
      name: 'Netflix',
      date: '1 day ago',
      job_title: 'UI Engineer',
      job_time: 'Full Time',
      job_position: 'Senior Level',
      salary: '$160/hr',
      location: 'Mumbai',
    },
    {
      logo: 'https://i.pinimg.com/736x/05/38/a2/0538a2166b0ee8ba45e5ffb38aceb8c8.jpg',
      name: 'Apple',
      date: '4 days ago',
      job_title: 'iOS Developer',
      job_time: 'Full Time',
      job_position: 'Mid Level',
      salary: '$145/hr',
      location: 'Pune',
    },
    {
      logo: 'https://i.pinimg.com/1200x/e4/88/77/e488777d759169c74b74aa95f07adbed.jpg',
      name: 'Tesla',
      date: '6 days ago',
      job_title: 'Software Engineer',
      job_time: 'Full Time',
      job_position: 'Senior Level',
      salary: '$155/hr',
      location: 'Bangalore',
    },
    {
      logo: 'https://i.pinimg.com/736x/4c/da/0b/4cda0b662effeca9c714884a3bc47ce1.jpg',
      name: 'Adobe',
      date: '2 weeks ago',
      job_title: 'Frontend Engineer',
      job_time: 'Remote',
      job_position: 'Mid Level',
      salary: '$120/hr',
      location: 'Remote',
    },
    {
      logo: 'https://i.pinimg.com/736x/1a/68/e2/1a68e21c776065c70542e56ea014cfa5.jpg',
      name: 'IBM',
      date: '3 weeks ago',
      job_title: 'Cloud Engineer',
      job_time: 'Full Time',
      job_position: 'Senior Level',
      salary: '$135/hr',
      location: 'Chennai',
    },
    {
      logo: 'https://i.pinimg.com/736x/e2/b7/48/e2b74811d8f20d1373ec2d085d1fcfb7.jpg',
      name: 'Spotify',
      date: '1 week ago',
      job_title: 'Web Developer',
      job_time: 'Remote',
      job_position: 'Junior Level',
      salary: '$115/hr',
      location: 'Remote',
    },
  ];
  return (
    <div className="container">
      {jobs.map(function (elem) {
        return (
          <Card
            logo={elem.logo}
            name={elem.name}
            date={elem.date}
            job_title={elem.job_title}
            job_time={elem.job_time}
            job_position={elem.job_position}
            salary={elem.salary}
            location={elem.location}
          />
        );
      })}
    </div>
  );
}

export default App;
