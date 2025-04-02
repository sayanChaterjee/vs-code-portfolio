import Head from 'next/head';

interface CustomHeadProps {
  title: string;
}

const CustomHead = ({ title }: CustomHeadProps) => {
  return (
    <Head>
      <title>{title}</title>
     
    </Head>
  );
};

export default CustomHead;

CustomHead.defaultProps = {
  title: 'Sayan Chatterjee | devch',
};
