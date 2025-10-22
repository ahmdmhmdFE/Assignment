import React from 'react'

const FooterLinks = ({linkName='link', linkUrl= 'linkId'}) => {
  return (
    <>
      <a href={`${linkUrl}`} className="hover:text-white transition-colors">
        {linkName}
      </a>
    </>
  );
}

export default FooterLinks
