import React from 'react';
import {Document, Page, Text, View, StyleSheet} from '@react-pdf/renderer';
const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontSize: 12,
        fontFamily: 'Helvetica',
        lineHeight: 1.5,
    },
    header:{
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 5,
    },
    tagline:{
      fontSize: 12,
      textAlign: 'center',
      color: 'gray',
      fontStyle: 'italic',
      marginBottom: 20,
    },
    info:{
      marginBottom: 10
    },
    bold:{
      fontWeight: 'bold',
    },
    label:{
      marginBottom: 3,
    },
    table:{
      display: 'table',
      width: 'auto',
      borderStyle: 'solid',
      borderWidth: 1,
      borderColor: '#bfbfbf',
      marginTop: 10,
    },
    tabelRow:{
      flexDirection: 'row',
    },
    tableColHeader:{
      width: '70%',
      borderColor: '#bfbfbf',
      borderStyle: 'solid',
      padding: 6,
      fontWeight: 'bold',
      borderRightWidth: 1,
      backgroundColor: '#eeeeee',
    },
    tableColHeaderRight:{
      width: '30%',
      borderColor: '#eeeeee',
      borderStyle: 'solid',
      borderWidth: 1,
      padding: 6,
      fontWeight: 'bold',
    },
    tableCol:{
      width: '30%',
      borderColor: '#bfbfbf',
      borderStyle: 'solid',
      padding: 6,
      borderTopWidth: 1,
      textAlign: 'right',
    },
    tableColRight:{
      width: '30%',
      padding:6,
      borderTopWidth:1,
      borderColor: '#bfbfbf',
      borderStyle: 'solid',
      textAlign: 'right',
    },
    tableRow:{
      backgroundColor: '#eeeeee',
      fontWeight: 'bold',
    },
});
const InvoiceDecument = ({data}) =>{
  const {
    date,
    location,
    adults,
    children,
    tourGuide,
    dinner,
    tax,
    subTotal,
    total,
    transport,
    restaurant, 
    hotel,
  } = data;
  const guidePrice  = Number(tourGuide) || 0;
  const dinnerPrice   = Number(dinner) || 0;
  const subtotalPrice   = Number(subTotal) || 0;
  const taxPrice = Number(tax) || 0;
  const totalPrice = Number(total) || 0;

  const bookingData = JSON.parse(localStorage.getItem("bookingStepDate")) || {};

  return (<>
  <PDFDownloadLink
  document={<InvoiceDecument data={{ ...bookingData, date: bookingData.checkInDate, subTotal: bookingData.subtotal, }}/>} fileName="Flynest-Invoice.pdf">Download Invoice
  </PDFDownloadLink>
  <Document>
    <Page size='A4' style={styles.page}>
      <Text style={styles.header}>FLYNEST BOOKING INVOICE</Text>
      <Text style={styles.tagline}>Thank you for choosing Flynest. We make your journey unforgettable! </Text>
      <View style={styles.info}>
        <Text style={styles.label}>
          <Text style={styles.bold}>Date:</Text>{date}
          </Text>
        <Text style={styles.label}>
          <Text style={styles.bold}>Location:</Text>{location}
        </Text>
      </View>
      <View style={styles.table}>
        <View style={styles.tabelRow}>
          <Text style={styles.tableColHeader}>Item Description</Text>
          <Text style={styles.tableColHeaderRight}>Amount</Text>
        </View>
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>Adults</Text>
          <Text style={styles.tableColRight}>{adults ?? 0}</Text>
        </View>
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>Children</Text>
          <Text style={styles.tableColRight}>{children ?? 0}</Text>
        </View>
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>Tour Guide</Text>
          <Text style={styles.tableColRight}>${guidePrice.toFixed(2)}</Text>
        </View>
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>Dinner</Text>
          <Text style={styles.tableColRight}>${dinnerPrice.toFixed(2)}</Text>
        </View>
        {transport?.title && (
          <View style={styles.tabelRow}>
            <Text style={styles.tableCol}>Transport - {transport.title}</Text>
            <Text style={styles.tableColRight}>${(Number(transport.cost) || 0).toFixed(2)}</Text>
          </View>
        )}
        {restaurant?.title && (
          <View style={styles.tabelRow}>
            <Text style={styles.tableCol}>Restaurant - {restaurant.title}</Text>
            <Text style={styles.tableColRight}>${(Number(restaurant.cost) || 0).toFixed(2)}</Text>
          </View>
        )}
        {hotel?.title && (
          <View style={styles.tabelRow}>
            <Text style={styles.tableCol}>Hotel - {hotel.title}</Text>
            <Text style={styles.tableColRight}>${(Number(hotel.cost) || 0).toFixed(2)}</Text>
          </View>
        )}
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>Sub Total</Text>
          <Text style={styles.tableColRight}>${subtotalPrice.toFixed(2)}</Text>
        </View>
        <View style={styles.tabelRow}>
          <Text style={styles.tableCol}>VAT Tax</Text>
          <Text style={styles.tableColRight}>${taxPrice.toFixed(2)}</Text>
        </View>
        <View style={[styles.tabelRow, styles.totalRow]}>
          <Text style={styles.tableCol}>Total Amount</Text>
          <Text style={styles.tableColRight}>${totalPrice.toFixed(2)}</Text>
        </View>
      </View>
    </Page>
  </Document>
  
    </>
    )
}

export default InvoiceDecument
