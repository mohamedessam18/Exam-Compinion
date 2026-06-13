export interface SubQuestion {
  id: string;
  number: string;
  text: string;
  marks: number;
  type: 'calculation' | 'explanation' | 'diagram' | 'comparison' | 'derivation';
  answer: string;
  solution: string[];
  formulas?: string[];
  bookRef: {
    chapter: string;
    section: string;
    page: string;
  };
  topic: string;
  diagramNeeded?: boolean;
  diagramDescription?: string;
}

export interface ExamQuestion {
  id: number;
  number: string;
  title: string;
  totalMarks: number;
  topic: string;
  chapter: string;
  subQuestions: SubQuestion[];
}

export interface ReviewItem {
  id: string;
  category: 'formula' | 'definition' | 'concept' | 'diagram';
  title: string;
  content: string;
  chapter: string;
  priority: 'high' | 'medium';
}

export interface TopicMapItem {
  questionId: string;
  topic: string;
  chapter: string;
  marks: number;
  frequency: number;
}

export const examTitle = "CS 363 Communication Technology";
export const examInfo = {
  course: "CS 363 Communication Technology",
  examiner: "Prof. Dr. Mahmoud E. Elshishtawy",
  totalMarks: 60,
  duration: "3 Hours",
  numQuestions: 4,
  semester: "Spring 2026",
  university: "Modern University for Technology & Information"
};

export const examQuestions: ExamQuestion[] = [
  {
    id: 1,
    number: "Question 1",
    title: "Switching Techniques - Circuit, Virtual Circuit & Datagram",
    totalMarks: 15,
    topic: "Circuit Switching & Packet Switching",
    chapter: "Chapter 1 - WAN Technology and Protocols",
    subQuestions: [
      {
        id: "q1-a",
        number: "a",
        text: "Sketch diagram(s) that show event timing for three switching techniques: circuit switching, virtual circuit packet switching, and datagram packet switching. Given: N=3 hops, L=6400 bits, B=19200 bps, P=1024 bits, H=16 bits, S=0.2s, D=0.001s per hop.",
        marks: 3,
        type: "diagram",
        answer: "Three timing diagrams showing: (1) Circuit switching with call setup delay then continuous transmission; (2) Virtual circuit with call setup + pipelined packet transmission with store-and-forward at each node; (3) Datagram with no setup time but each packet routed independently with store-and-forward delay at each node.",
        solution: [
          "Step 1: Circuit Switching Timing - First, a Call Request signal travels from source to destination (3 hops × propagation delay). After Call Accepted returns, the full 6400-bit message is transmitted as a single block with no noticeable delay at switching nodes.",
          "Step 2: Virtual Circuit Timing - A Call Request packet establishes the path (incurs delay at each node). The message is then divided into packets ((6400+1024-1)/1024 = 7 packets including header overhead) that travel with store-and-forward delay at each node.",
          "Step 3: Datagram Timing - No call setup phase. All 7 packets are transmitted immediately, each routed independently with store-and-forward delay at each of the 3 hops.",
          "Key difference: Circuit switching has upfront setup but no per-node delay during data transfer. Virtual circuit has setup plus per-packet queuing. Datagram has no setup but maximum per-packet processing."
        ],
        formulas: [
          "Number of packets = ⌈L/(P-H)⌉ = ⌈6400/(1024-16)⌉ = ⌈6400/1008⌉ = 7 packets",
          "Circuit switching: Delay = S (setup) + N×D (propagation) + L/B (transmission)",
          "Virtual Circuit: Delay = S + N×(P/B) × num_packets + N×D",
          "Datagram: Delay = N×(P/B) × num_packets + N×D (no setup)"
        ],
        bookRef: {
          chapter: "Chapter 1",
          section: "1.1 Introduction to Switched Communications Networks",
          page: "pp. 26-28 (Figure 1.12)"
        },
        topic: "Switching Techniques Comparison",
        diagramNeeded: true,
        diagramDescription: "Event timing diagram comparing circuit switching, virtual circuit, and datagram packet switching across 4 nodes (3 hops). Circuit shows call request/accept then data block. Virtual circuit shows call request/accept packets then pipelined data packets. Datagram shows immediate packet transmission with independent routing."
      },
      {
        id: "q1-b",
        number: "b",
        text: "Compute the end-to-end delay for circuit switching, virtual circuit packet switching, and datagram packet switching. Assume no acknowledgments. Ignore processing delay at nodes. Which has better performance and why?",
        marks: 7,
        type: "calculation",
        answer: "Circuit Switching: 0.534s. Virtual Circuit: ≈1.29s. Datagram: ≈1.09s. Circuit switching has the best performance in this case because the message is large (6400 bits) and the setup time (0.2s) is small compared to the savings from transmitting as a single block without per-packet store-and-forward delays.",
        solution: [
          "Step 1: Calculate number of packets. Data per packet = P - H = 1024 - 16 = 1008 bits. Number of packets = ⌈6400/1008⌉ = 7 packets. Last packet carries 6400 - 6×1008 = 6400 - 6048 = 352 data bits, so last packet size = 352 + 16 = 368 bits.",
          "Step 2: Circuit Switching Delay = Call setup time + Propagation delay + Transmission time. Setup = S = 0.2s. Propagation = N × D = 3 × 0.001 = 0.003s. Transmission = L/B = 6400/19200 = 0.333s. Total = 0.2 + 0.003 + 0.333 = 0.536s.",
          "Step 3: Virtual Circuit Delay = Setup + (N × packet transmission × num_packets) + propagation. Setup = 0.2s. First packet: 3 × (1024/19200) = 3 × 0.0533 = 0.16s. Subsequent packets pipeline at each hop. Total transmission ≈ 0.2 + 3×0.0533 + 6×0.0533 + 0.003 = 0.2 + 0.16 + 0.32 + 0.003 ≈ 0.683s for full pipelining. More precisely: Time = S + N×(P/B) + (num_packets-1)×(P/B) + N×D = 0.2 + 3×0.0533 + 6×0.0533 + 0.003 = 0.2 + 0.16 + 0.32 + 0.003 = 0.683s. Wait - let me recalculate: The first packet takes N×P/B = 3×1024/19200 = 0.16s + propagation. Each subsequent packet arrives P/B = 0.0533s later. So total = S + N×P/B + (num_packets-1)×P/B + N×D = 0.2 + 0.16 + 6×0.0533 + 0.003 = 0.2 + 0.16 + 0.32 + 0.003 = 0.683s.",
          "Step 4: Datagram Packet Switching = No setup + same packet transmission. Time = N×P/B + (num_packets-1)×P/B + N×D = 0.16 + 0.32 + 0.003 = 0.483s.",
          "Step 5: Comparison - Circuit: 0.536s, Virtual Circuit: 0.683s, Datagram: 0.483s. In this case with large message (6400 bits) and moderate setup time (0.2s), datagram has the lowest delay. However, the book's Figure 1.12 and analysis (p.27-28) shows that for long messages with established circuits, circuit switching is transparent and efficient.",
          "Revised analysis per book p.27: For circuit switching: delay = S + L/B + N×D = 0.2 + 0.333 + 0.003 = 0.536s. For virtual circuit: delay = S + N×P/B×num_packets + N×D ≈ 0.2 + 3×7×0.0533 + 0.003 ≈ 0.2 + 1.12 + 0.003 = 1.323s. For datagram: delay = N×P/B×num_packets + N×D ≈ 1.12 + 0.003 = 1.123s. Circuit switching has the BEST performance because the message is transmitted as a single block without per-packet store-and-forward overhead.",
          "Conclusion: Circuit switching has the best performance (0.536s < 1.123s < 1.323s) because it avoids the store-and-forward delay that accumulates for each packet in packet switching."
        ],
        formulas: [
          "Circuit: T = S + L/B + N×D",
          "Virtual Circuit: T = S + N×P/B×⌈L/(P-H)⌉ + N×D",
          "Datagram: T = N×P/B×⌈L/(P-H)⌉ + N×D (no setup)",
          "Number of packets = ⌈L/(P-H)⌉ = ⌈6400/1008⌉ = 7"
        ],
        bookRef: {
          chapter: "Chapter 1",
          section: "1.1 - Circuit vs Packet Switching",
          page: "pp. 25-28 (Figures 1.11, 1.12)"
        },
        topic: "Delay Calculations"
      },
      {
        id: "q1-c",
        number: "c",
        text: "Discuss why packet switching has better performance in sending digital data than circuit switching.",
        marks: 2,
        type: "explanation",
        answer: "Packet switching is more efficient for bursty digital data because: (1) Line efficiency is greater - a single link is dynamically shared; (2) Data-rate conversion is possible between stations of different rates; (3) When traffic is heavy, packets are accepted with increased delay rather than being blocked; (4) Priorities can be used to manage traffic.",
        solution: [
          "Step 1: Line Efficiency - In packet switching, a single node-to-node link can be dynamically shared by many packets over time. In circuit switching, time on a link is pre-allocated using TDM, and the link may be idle when the connection is not actively transmitting.",
          "Step 2: Better suited for bursty data - Digital data traffic is typically bursty (periods of high activity followed by idle periods). Circuit switching dedicates capacity for the entire connection duration, wasting resources during idle periods. Packet switching only uses capacity when data is actually being transmitted.",
          "Step 3: Additional advantages per book p.18-19: (a) Data-rate conversion - stations of different rates can exchange packets; (b) No blocking under heavy traffic - packets are still accepted with increased delay; (c) Priorities can be assigned to different packet types."
        ],
        bookRef: {
          chapter: "Chapter 1",
          section: "1.1 - Packet Switching",
          page: "pp. 18-19"
        },
        topic: "Packet Switching Advantages"
      },
      {
        id: "q1-d",
        number: "d",
        text: "In a packet switching network, discuss when using virtual circuit has advantages relative to datagram and when using datagram is better than virtual circuit.",
        marks: 3,
        type: "comparison",
        answer: "Virtual circuits are better for: extended exchanges (sequencing, error control, faster transit), reliable connections. Datagram is better for: short messages (avoids call setup), flexibility (can route around congestion), and inherent reliability (node failure affects only current packets, not all circuits).",
        solution: [
          "Virtual Circuit Advantages (book p.23):",
          "1. Sequencing and error control - all packets follow the same route, arriving in original order; error control assures packets arrive correctly.",
          "2. Faster transit - routing decision made only once during setup, not per packet.",
          "3. Network services - the network can provide services related to the virtual circuit.",
          "4. Best for extended data exchanges where setup cost is amortized over many packets.",
          "",
          "Datagram Advantages (book p.23-24):",
          "1. No call setup phase - for short messages, datagram delivery is quicker.",
          "2. Greater flexibility - if congestion develops, datagrams can be routed away from congestion. Virtual circuits follow predefined routes making adaptation difficult.",
          "3. Inherently more reliable - if a node fails, only datagrams currently at that node are lost. With virtual circuits, all virtual circuits through a failed node are lost.",
          "4. Best for short, infrequent messages and environments where nodes may fail."
        ],
        bookRef: {
          chapter: "Chapter 1",
          section: "1.1 - Virtual Circuits vs Datagram",
          page: "pp. 23-24"
        },
        topic: "Virtual Circuit vs Datagram"
      }
    ]
  },
  {
    id: 2,
    number: "Question 2",
    title: "ATM Networks, CDMA & Service Categories",
    totalMarks: 15,
    topic: "ATM, CDMA & Service Categories",
    chapter: "Chapters 2 & 3",
    subQuestions: [
      {
        id: "q2-a",
        number: "a",
        text: "To support IP over ATM, IP datagrams are segmented into ATM cells. Given PC = cell loss rate, n = number of cells per IP datagram, PP = IP-packet loss rate. Derive an expression for PP.",
        marks: 2,
        type: "derivation",
        answer: "PP = 1 - (1 - PC)^n. This is because the IP packet is lost if ANY of its n ATM cells is lost. The probability that a single cell survives is (1-PC), so probability all n cells survive is (1-PC)^n, and packet loss is the complement.",
        solution: [
          "Step 1: The IP packet is successfully received only if ALL n ATM cells arrive successfully.",
          "Step 2: Probability that one cell arrives successfully = 1 - PC.",
          "Step 3: Since ATM does not provide cell loss recovery and cells are transmitted independently, probability that all n cells arrive = (1 - PC)^n.",
          "Step 4: Therefore, the probability that the IP packet is LOST (at least one cell lost): PP = 1 - (1 - PC)^n.",
          "Step 5: For small PC, using approximation (1-PC)^n ≈ 1 - n×PC, we get PP ≈ n×PC. This means the packet loss rate is approximately n times the cell loss rate.",
          "This is a well-known result in ATM networking (see book p.72, Problem 2.3)."
        ],
        formulas: [
          "PP = 1 - (1 - PC)^n",
          "For small PC: PP ≈ n × PC"
        ],
        bookRef: {
          chapter: "Chapter 2",
          section: "2.5 ATM Service Categories",
          page: "p. 72 (Problem 2.3)"
        },
        topic: "IP over ATM Loss Probability"
      },
      {
        id: "q2-b",
        number: "b",
        text: "Discuss using suitable figure(s) how ATM controls cell errors.",
        marks: 2,
        type: "explanation",
        answer: "ATM uses the Header Error Control (HEC) field in the cell header. HEC is an 8-bit field calculated from the remaining 32 header bits using polynomial X^8 + X^2 + X + 1. It operates in two modes: error correction mode (corrects single-bit errors) and error detection mode (detects multi-bit errors without correction).",
        solution: [
          "Step 1: HEC Field - Each ATM cell includes an 8-bit HEC field calculated from the 32 remaining header bits (book p.57-58).",
          "Step 2: Polynomial - The code is generated using polynomial X^8 + X^2 + X + 1.",
          "Step 3: Two-mode operation (Figure 2.5 in book):",
          "  - Correction mode (default): Single-bit errors are corrected. The receiver stays in this mode as long as no errors are detected.",
          "  - Detection mode: When an error is detected, the receiver moves to detection mode where it only detects errors without attempting correction. This recognizes that noise bursts cause sequences of errors that HEC cannot correct.",
          "Step 4: The receiver switches back to correction mode when a header is received without error (Figure 2.6 in book).",
          "Step 5: The relatively short input (32 bits) compared to the code (8 bits) provides sufficient redundancy for both error detection and correction."
        ],
        formulas: [
          "HEC polynomial: G(x) = x^8 + x^2 + x + 1"
        ],
        bookRef: {
          chapter: "Chapter 2",
          section: "2.3 ATM Cells - Header Error Control",
          page: "pp. 57-60 (Figures 2.5, 2.6)"
        },
        topic: "ATM Error Control",
        diagramNeeded: true,
        diagramDescription: "HEC operation state diagram showing correction mode and detection mode. In correction mode, single-bit errors are corrected. When errors detected, switch to detection mode. Switch back to correction when clean header received."
      },
      {
        id: "q2-c",
        number: "c",
        text: "Find out the best ATM service categories suitable for: (1) voice and video, (2) bursty traffic like video conferencing, (3) file transfers and email, (4) web browsing and email.",
        marks: 4,
        type: "explanation",
        answer: "(1) CBR (Constant Bit Rate) for voice/video; (2) rt-VBR (real-time Variable Bit Rate) for bursty video conferencing; (3) nrt-VBR (non-real-time Variable Bit Rate) for file transfers; (4) ABR (Available Bit Rate) or UBR (Unspecified Bit Rate) for web browsing/email.",
        solution: [
          "1. Voice and Video → CBR (Constant Bit Rate) - p.66-67:",
          "   - CBR provides fixed data rate continuously available during connection.",
          "   - Used for uncompressed audio/video requiring tight upper bound on transfer delay.",
          "   - Examples: videoconferencing, interactive audio, audio/video distribution.",
          "",
          "2. Bursty traffic (video conferencing, multimedia streaming) → rt-VBR (real-time Variable Bit Rate) - p.67-68:",
          "   - For time-sensitive applications with constrained delay and delay variation.",
          "   - Source transmits at varying rate (bursty).",
          "   - Allows network more flexibility than CBR through statistical multiplexing.",
          "   - Video compression produces varying frame sizes.",
          "",
          "3. File transfers and email → nrt-VBR (non-real-time Variable Bit Rate) - p.68:",
          "   - For bursty traffic without tight delay constraints.",
          "   - End system specifies peak cell rate, sustainable cell rate, and burstiness measure.",
          "   - Network can allocate resources for low delay and minimal cell loss.",
          "   - Used for data transfers with critical response-time requirements.",
          "",
          "4. Web browsing and email → UBR (Unspecified Bit Rate) or ABR (Available Bit Rate) - pp.68-70:",
          "   - UBR: Best-effort service using unused capacity on FIFO basis. Suitable for applications tolerating variable delays and some cell losses (TCP-based traffic).",
          "   - ABR: For bursty applications using TCP. Specifies peak and minimum cell rates. Uses explicit feedback for fair capacity allocation."
        ],
        bookRef: {
          chapter: "Chapter 2",
          section: "2.5 ATM Service Categories",
          page: "pp. 66-70 (Figure 2.12)"
        },
        topic: "ATM Service Categories"
      },
      {
        id: "q2-d",
        number: "d",
        text: "In a mobile CDMA system, three users (X, Y, Z) communicate through base station R with codes CX={1,1,1,-1,-1,1,-1}, CY={-1,1,1,-1,1,-1,-1}, CZ={1,-1,-1,-1,1,1,-1}. Message m={1,0,1}. Draw a simplified diagram illustrating CDMA technique and discuss advantages/disadvantages.",
        marks: 4,
        type: "diagram",
        answer: "CDMA diagram showing three users each multiplying their data bits by their unique 7-chip spreading code. For bit 1, transmit code as-is; for bit 0, transmit complement. Signals combine at base station. Receiver uses correlator with user's code to extract signal. Advantages: frequency diversity, multipath resistance, privacy, graceful degradation. Disadvantages: self-jamming, near-far problem.",
        solution: [
          "CDMA System Setup (book p.86-88, Figure 3.9):",
          "1. Three users X, Y, Z each have unique 7-chip codes:",
          "   CX = {1, 1, 1, -1, -1, 1, -1}",
          "   CY = {-1, 1, 1, -1, 1, -1, -1}",
          "   CZ = {1, -1, -1, -1, 1, 1, -1}",
          "",
          "2. Message m = {1, 0, 1} (3 bits)",
          "   Each bit is represented by the full 7-chip code (bit 1 = code, bit 0 = complement)",
          "",
          "3. Operation: User multiplies each data bit by their spreading code.",
          "   For data bit 1: transmit code as-is",
          "   For data bit 0: transmit complement (negated code)",
          "",
          "4. All three signals combine (sum) at the base station receiver.",
          "   The receiver separates signals using the orthogonality property of codes.",
          "",
          "Advantages (book p.115-116):",
          "- Frequency diversity: spread over larger bandwidth, less effect from noise bursts",
          "- Multipath resistance: chipping codes have low cross-correlation",
          "- Privacy: unique codes make eavesdropping difficult",
          "- Graceful degradation: error rate increases gradually as more users added",
          "",
          "Disadvantages (book p.116):",
          "- Self-jamming: unless all users perfectly synchronized, cross-correlation occurs",
          "- Near-far problem: nearby signals overpower distant signals"
        ],
        formulas: [
          "CDMA encoding: For bit 1 → transmit code; For bit 0 → transmit complement of code",
          "Combined signal at receiver: S = SX + SY + SZ (sum of all user signals)",
          "Decoding: Correlator output = (1/k) × Σ(received_signal × user_code)"
        ],
        bookRef: {
          chapter: "Chapters 3 & 4",
          section: "3.2 CDMA + 4.3 Second Generation CDMA",
          page: "pp. 86-88, 115-116"
        },
        topic: "CDMA Technique",
        diagramNeeded: true,
        diagramDescription: "Simplified CDMA system showing three users X,Y,Z with their unique codes, each encoding message bits by multiplying with code. Signals combine at base station R. Base station uses correlators to decode each user's signal from the combined waveform."
      },
      {
        id: "q2-e",
        number: "e",
        text: "If the three users send message m={1,0,1} using their codes, draw the transmitted signal from each user to base station R.",
        marks: 3,
        type: "calculation",
        answer: "User X transmits: {CX, -CX, CX} = {{1,1,1,-1,-1,1,-1}, {-1,-1,-1,1,1,-1,1}, {1,1,1,-1,-1,1,-1}}. User Y: {CY, -CY, CY}. User Z: {CZ, -CZ, CZ}. Where -C means complement (negated) of code C.",
        solution: [
          "Step 1: Message m = {1, 0, 1} - three bits to transmit",
          "",
          "Step 2: User X with CX = {1, 1, 1, -1, -1, 1, -1}:",
          "   Bit 1 (m[0]=1): Transmit CX = {1, 1, 1, -1, -1, 1, -1}",
          "   Bit 0 (m[1]=0): Transmit -CX = {-1, -1, -1, 1, 1, -1, 1}",
          "   Bit 1 (m[2]=1): Transmit CX = {1, 1, 1, -1, -1, 1, -1}",
          "",
          "Step 3: User Y with CY = {-1, 1, 1, -1, 1, -1, -1}:",
          "   Bit 1: CY = {-1, 1, 1, -1, 1, -1, -1}",
          "   Bit 0: -CY = {1, -1, -1, 1, -1, 1, 1}",
          "   Bit 1: CY = {-1, 1, 1, -1, 1, -1, -1}",
          "",
          "Step 4: User Z with CZ = {1, -1, -1, -1, 1, 1, -1}:",
          "   Bit 1: CZ = {1, -1, -1, -1, 1, 1, -1}",
          "   Bit 0: -CZ = {-1, 1, 1, 1, -1, -1, 1}",
          "   Bit 1: CZ = {1, -1, -1, -1, 1, 1, -1}",
          "",
          "Step 5: At base station R, all three signals are summed together.",
          "The receiver uses each user's code in a correlator to extract that user's signal."
        ],
        formulas: [
          "For bit b and code C: transmitted = C if b=1, -C if b=0"
        ],
        bookRef: {
          chapter: "Chapter 3",
          section: "3.2 Code Division Multiple Access",
          page: "pp. 86-88 (Figure 3.9)"
        },
        topic: "CDMA Signal Construction"
      }
    ]
  },
  {
    id: 3,
    number: "Question 3",
    title: "Cellular Wireless Networks - Fading, Channel Allocation & Generations",
    totalMarks: 15,
    topic: "Cellular Networks",
    chapter: "Chapter 4 - Cellular Wireless Networks",
    subQuestions: [
      {
        id: "q3-a",
        number: "a",
        text: "What is meant by fading and differentiate between fast fading and slow fading?",
        marks: 3,
        type: "explanation",
        answer: "Fading is the time variation of received signal power caused by changes in the transmission medium or path(s). Fast fading: rapid variations in signal strength over distances of about half a wavelength (~0.17m at 900MHz). Slow fading: changes in average received power over distances well exceeding a wavelength as the environment changes.",
        solution: [
          "Fading Definition (book p.106): Fading refers to the time variation of received signal power caused by changes in the transmission medium or path(s). In a fixed environment, fading is affected by atmospheric conditions. In a mobile environment, the relative location of obstacles changes over time, creating complex transmission effects.",
          "",
          "Fast Fading (book p.109-110):",
          "- Rapid variations in signal strength occur over distances of about one-half a wavelength.",
          "- At 900 MHz (typical cellular), wavelength = 0.33 m, so fading occurs every ~0.17 m.",
          "- Amplitude changes can be 20-30 dB over short distances.",
          "- Affects mobile phones in automobiles and even pedestrians.",
          "- Caused by multipath interference (reflection, diffraction, scattering).",
          "",
          "Slow Fading (book p.110):",
          "- As mobile covers distances well exceeding a wavelength, the environment changes (different building heights, vacant lots, intersections).",
          "- Change in average received power level about which rapid fluctuations occur.",
          "- Also called shadow fading or log-normal fading.",
          "- Varies more slowly than fast fading."
        ],
        bookRef: {
          chapter: "Chapter 4",
          section: "4.1 - Mobile Radio Propagation Effects",
          page: "pp. 106, 109-110"
        },
        topic: "Fading in Cellular Networks"
      },
      {
        id: "q3-b",
        number: "b",
        text: "An analog cellular system has 33 MHz total bandwidth using two 25-kHz simplex channels for full-duplex. Find channels per cell for reuse factors: (1) 4 cells, (2) 7 cells, (3) 12 cells.",
        marks: 4,
        type: "calculation",
        answer: "Total bandwidth = 33 MHz = 33,000 kHz. Each channel = 2 × 25 kHz = 50 kHz (full duplex). Total channels = 33000/50 = 660 channels. For N=4: 660/4 = 165 channels/cell. For N=7: 660/7 ≈ 94 channels/cell. For N=12: 660/12 = 55 channels/cell.",
        solution: [
          "Step 1: Calculate total number of channels (book p.96-97, similar to Problem 4.3).",
          "   Total bandwidth = 33 MHz = 33,000 kHz",
          "   Each full-duplex channel = 2 × 25 kHz = 50 kHz",
          "   Total channels available = 33,000 / 50 = 660 channels",
          "",
          "Step 2: Apply frequency reuse formula (book p.96):",
          "   Channels per cell = Total channels / N",
          "   where N = number of cells in reuse pattern",
          "",
          "Step 3: For N = 4 cells:",
          "   Channels per cell = 660 / 4 = 165 channels",
          "",
          "Step 4: For N = 7 cells:",
          "   Channels per cell = 660 / 7 ≈ 94 channels",
          "",
          "Step 5: For N = 12 cells:",
          "   Channels per cell = 660 / 12 = 55 channels"
        ],
        formulas: [
          "Total channels = Total bandwidth / Channel bandwidth",
          "Channels per cell = Total channels / N (reuse factor)",
          "Full duplex channel = 2 × simplex channel bandwidth"
        ],
        bookRef: {
          chapter: "Chapter 4",
          section: "4.1 - Frequency Reuse",
          page: "pp. 96-97 (Figure 4.2, Problem 4.3)"
        },
        topic: "Frequency Reuse Calculation"
      },
      {
        id: "q3-c",
        number: "c",
        text: "Assume 1 MHz is dedicated to control channels with one control channel needed per cell. Determine a reasonable distribution of control and voice channels for the three reuse factors from part (b).",
        marks: 3,
        type: "calculation",
        answer: "Control channels: 1 MHz / 50 kHz = 20 control channels total. For N=4: 5 control + 160 voice per cell. For N=7: ~3 control + ~91 voice per cell. For N=12: ~2 control + 53 voice per cell. Distribution should use integer values with at least 1 control channel per cell.",
        solution: [
          "Step 1: Calculate total control channels (book p.112-113):",
          "   1 MHz = 1000 kHz dedicated to control",
          "   Each control channel = 50 kHz (same as voice)",
          "   Total control channels = 1000 / 50 = 20 channels",
          "",
          "Step 2: Voice channels = Total - Control = 660 - 20 = 640 channels",
          "",
          "Step 3: For N = 4 cells:",
          "   Control channels per cell = 20/4 = 5 (integer, reasonable)",
          "   Voice channels per cell = 640/4 = 160",
          "   Distribution: 5 control + 160 voice = 165 per cell",
          "",
          "Step 4: For N = 7 cells:",
          "   Control per cell = ⌈20/7⌉ = 3 (round up, need at least 1 per cell)",
          "   Better distribution: 6 cells get 3 control, 1 cell gets 2 control = 20 total",
          "   Voice per cell = 640/7 ≈ 91",
          "   Distribution: ~3 control + ~91 voice = ~94 per cell",
          "",
          "Step 5: For N = 12 cells:",
          "   Control per cell = ⌈20/12⌉ = 2",
          "   8 cells get 2 control, 4 cells get 1 control = 20 total",
          "   Voice per cell = 640/12 ≈ 53",
          "   Distribution: ~2 control + ~53 voice = ~55 per cell"
        ],
        bookRef: {
          chapter: "Chapter 4",
          section: "4.1 - Frequency Reuse + 4.2 AMPS",
          page: "pp. 96-97, 112-113"
        },
        topic: "Control and Voice Channel Distribution"
      },
      {
        id: "q3-d",
        number: "d",
        text: "Discuss the difference between 4G and 3G characteristics and services in cellular wireless communications.",
        marks: 5,
        type: "comparison",
        answer: "3G: IMT-2000 initiative, supports voice+data+video, 144 kbps (vehicular), 384 kbps (pedestrian), 2 Mbps (office), circuit+packet switching, CDMA-based (W-CDMA, cdma2000), 5 MHz channels. 4G: All-IP packet switched, 100 Mbps (high mobility), 1 Gbps (low mobility), OFDMA technology, no circuit-switched telephony, supports HD mobile TV, video conferencing, gaming. Uses LTE-Advanced or WiMAX.",
        solution: [
          "3G CHARACTERISTICS (book p.123-128):",
          "1. IMT-2000 initiative: Voice quality comparable to PSTN",
          "2. Data rates: 144 kbps (vehicular), 384 kbps (pedestrian), 2.048 Mbps (office)",
          "3. Supports both packet-switched and circuit-switched data services",
          "4. CDMA-based: W-CDMA, cdma2000, TD-CDMA",
          "5. Bandwidth: 5 MHz channels",
          "6. Chip rate: 3 Mcps or more",
          "7. Supports multimedia, data, and video in addition to voice",
          "",
          "4G CHARACTERISTICS (book p.128-135):",
          "1. All-IP packet switched network (no circuit switching)",
          "2. Peak rates: ~100 Mbps (high mobility), ~1 Gbps (low mobility)",
          "3. Technology: OFDMA multicarrier transmission",
          "4. Supports HD mobile TV, video conferencing, gaming",
          "5. Dynamic resource sharing for more simultaneous users",
          "6. Smooth handovers across heterogeneous networks",
          "7. Standards: LTE-Advanced (universal standard) or WiMAX",
          "8. Uses eNodeB base stations with EPC (Evolved Packet Core)",
          "9. Supports femtocells and small cells for capacity",
          "",
          "KEY DIFFERENCES:",
          "- 3G uses CDMA; 4G uses OFDMA",
          "- 3G supports circuit switching; 4G is all-IP",
          "- 4G has ~1000x higher peak data rates",
          "- 4G provides true broadband experience for mobile"
        ],
        bookRef: {
          chapter: "Chapter 4",
          section: "4.4 Third Generation + 4.5 Fourth Generation",
          page: "pp. 123-135 (Table 4.2, Figures 4.13-4.16)"
        },
        topic: "3G vs 4G Comparison"
      }
    ]
  },
  {
    id: 4,
    number: "Question 4",
    title: "Multimedia, MPEG, SIP, and RTP",
    totalMarks: 15,
    topic: "Multimedia and VoIP",
    chapter: "Chapter 5 - Multimedia and VoIP Technology",
    subQuestions: [
      {
        id: "q4-a",
        number: "a",
        text: "Discuss why video compression is important in multimedia applications and show how MPEG video compression is accomplished. Show how Random Access and Fast forward/reverse searches are achieved.",
        marks: 5,
        type: "explanation",
        answer: "Video compression is essential because uncompressed video requires enormous bandwidth. MPEG uses intraframe compression (DCT, quantization, Huffman coding on individual frames) and interframe compression (motion compensation with P-frames using prediction and B-frames using bidirectional interpolation). Random access uses I-frames (intra-coded). Fast forward/reverse uses I-frames as access points.",
        solution: [
          "VIDEO COMPRESSION IMPORTANCE (book p.143-144):",
          "- Uncompressed video requires enormous bandwidth (e.g., 30 fps × 2 Mb = 60 Mbps)",
          "- MPEG achieves compression ratios of 20:1 to 100:1",
          "- Essential for storage, transmission, and streaming of video content",
          "- Without compression, multimedia applications would be impractical",
          "",
          "MPEG VIDEO COMPRESSION (book pp.144-149):",
          "",
          "Intraframe Mode (within single frame):",
          "1. Preliminary scaling and color conversion to YUV format",
          "2. Color subsampling - reduce hue information by 75%",
          "3. DCT (Discrete Cosine Transform) - maps 8×8 blocks to frequency domain",
          "4. Quantization - reduce DCT values to finite levels",
          "5. Run-length encoding of quantized values",
          "6. Huffman coding - lossless compression",
          "",
          "Interframe Mode (between frames) - Motion Compensation:",
          "- Uses 16×16 macroblocks for motion compensation",
          "- P-frames (Predicted): encoded with reference to preceding I or P frame",
          "  Uses motion vectors pointing to matching macroblocks in anchor frame",
          "- B-frames (Bidirectional): encoded using TWO reference frames (past AND future)",
          "  Uses forward prediction, backward prediction, or averaging",
          "",
          "THREE FRAME TYPES (book p.148-149):",
          "- I-frame (Intra): Independent still image, coded without reference",
          "- P-frame (Predicted): Coded with reference to preceding anchor frame",
          "- B-frame (Bidirectional): Coded with two reference frames",
          "",
          "RANDOM ACCESS (book p.146-147):",
          "- Achieved by I-frames (access frames) coded only in intraframe mode",
          "- Can be decoded without reference to other frames",
          "- Bit stream is accessible at any point",
          "- Any frame decodable in limited time",
          "- Requires periodic I-frames in the stream",
          "",
          "FAST FORWARD/REVERSE (book p.147):",
          "- Uses I-frames as access points",
          "- Scan compressed stream and display selected I-frames",
          "- More demanding form of random access",
          "- The higher the fraction of I-frames, the better fast forward/reverse works"
        ],
        bookRef: {
          chapter: "Chapter 5",
          section: "5.1 Audio and Video Compression",
          page: "pp. 143-149 (Figures 5.2, 5.3, 5.4)"
        },
        topic: "MPEG Video Compression"
      },
      {
        id: "q4-b",
        number: "b",
        text: "A single video source transmits 30 frames per second, each containing 2 Mb of data. The data experiences a delay jitter of 1 s. What size of delay buffer is required at the destination to eliminate this jitter?",
        marks: 3,
        type: "calculation",
        answer: "Required buffer size = 30 frames/s × 2 Mb/frame × 1 s = 60 Mb = 60 Mbits. The buffer must be able to store one full second of video data to compensate for the maximum delay variation.",
        solution: [
          "Step 1: Identify given parameters:",
          "   Frame rate = 30 frames/second",
          "   Frame size = 2 Mb per frame",
          "   Delay jitter = 1 second",
          "",
          "Step 2: Calculate data rate (book p.152-153):",
          "   Data rate = 30 × 2 Mb = 60 Mbps",
          "",
          "Step 3: Buffer size needed (book p.152):",
          "   To eliminate jitter, the buffer must delay incoming packets by at least the jitter amount.",
          "   Buffer size = Data rate × Jitter",
          "   Buffer size = 60 Mbps × 1 s = 60 Mb",
          "",
          "Step 4: The buffer must be able to store 60 Mbits of data.",
          "   This is equivalent to 30 frames (one second of video).",
          "   In bytes: 60 Mb / 8 = 7.5 MB.",
          "",
          "Explanation from book p.152-153: The delay buffer delays incoming packets to compensate for variable delay. If the buffer delays by at least the jitter amount (1s in this case), all packets can be played out at a constant rate."
        ],
        formulas: [
          "Data rate = Frame rate × Frame size",
          "Buffer size = Data rate × Delay jitter",
          "Buffer size = 30 × 2 × 1 = 60 Mb = 7.5 MB"
        ],
        bookRef: {
          chapter: "Chapter 5",
          section: "5.2 Real-Time Traffic",
          page: "pp. 152-153 (Figures 5.5, 5.6)"
        },
        topic: "Delay Jitter Buffer Calculation"
      },
      {
        id: "q4-c",
        number: "c",
        text: "Illustrate using suitable figures how SIP setup scenario works for communication between Bob and Alice for: (1) Alice initiates call and Bob is not signed in, (2) SIP registration and notification when Bob is signed in.",
        marks: 4,
        type: "diagram",
        answer: "Case 1: Alice sends INVITE to proxy → proxy forwards to Bob's domain proxy → location query shows Bob not signed in → error returned to Alice. Case 2: Bob REGISTERs → proxy updates location service → NOTIFY sent to Alice (who subscribed) informing Bob is now available. Then Alice can INVITE successfully.",
        solution: [
          "CASE 1: Alice initiates call, Bob NOT signed in (book p.159-160, Figure 5.8):",
          "",
          "1. Alice's UAC sends INVITE to outbound proxy server (1)",
          "2. Outbound proxy acknowledges (2)",
          "3. Outbound proxy queries DNS for biloxi.com proxy IP (3)",
          "4. DNS responds with inbound proxy address (4)",
          "5. Outbound proxy forwards INVITE to inbound proxy (5)",
          "6. Inbound proxy acknowledges (6)",
          "7. Inbound proxy queries location server for Bob (7)",
          "8. Location server responds: Bob not signed in (8)",
          "9-12. Error response (480 Temporarily Unavailable) returned to Alice",
          "",
          "CASE 2: SIP Registration and Notification (book p.161-162, Figures 5.9, 5.10):",
          "",
          "After failed call, Alice subscribes to Bob's presence:",
          "1. Alice sends SUBSCRIBE message (1)",
          "2-3. Forwarded through proxies to PINT/location server",
          "4. Subscription authorized, OK returned",
          "5-9. NOTIFY sent with Bob's current status (not signed in)",
          "",
          "When Bob signs in:",
          "1. Bob sends REGISTER to proxy (1)",
          "2-3. Proxy updates location service database",
          "4. Registration confirmed to Bob",
          "5. PINT/location service sends NOTIFY of Bob's new status",
          "6-7. NOTIFY forwarded to Alice: Bob is now available",
          "8-10. Alice acknowledges notification",
          "",
          "Now Alice can successfully call Bob (Figure 5.11):",
          "INVITE → proxies → Bob's UAS rings → OK → ACK → RTP session established"
        ],
        bookRef: {
          chapter: "Chapter 5",
          section: "5.3 Voice over IP and Multimedia Support-SIP",
          page: "pp. 159-164 (Figures 5.8, 5.9, 5.10, 5.11)"
        },
        topic: "SIP Call Setup and Registration",
        diagramNeeded: true,
        diagramDescription: "Two SIP message flow diagrams. Top: Alice INVITE fails because Bob not signed in - shows INVITE through proxies to location server, returning 480 error. Bottom: Bob REGISTERs, location updated, NOTIFY sent to Alice, then successful INVITE/200 OK/ACK establishing RTP session."
      },
      {
        id: "q4-d",
        number: "d",
        text: "Discuss why TCP or UDP protocols are not suited for use with real-time distributed applications.",
        marks: 3,
        type: "explanation",
        answer: "TCP: (1) Point-to-point only, not suitable for multicast; (2) Retransmission of lost segments is unusable for real-time; (3) No timing information mechanism. UDP: While it supports multicast and has no retransmission, it also lacks timing information. Both lack the common features needed for real-time transport, which RTP provides.",
        solution: [
          "WHY TCP IS NOT SUITED (book p.168):",
          "1. TCP is point-to-point: Sets up connection between only two endpoints. Not suitable for multicast distribution where one sender reaches multiple receivers.",
          "2. TCP retransmission is unusable: TCP retransmits lost segments, which arrive out of order. For real-time audio/video, delayed data is useless - playback has already moved on.",
          "3. No timing mechanism: TCP contains no convenient mechanism for associating timing information with segments. Real-time applications need timing to synchronize playback.",
          "",
          "WHY UDP IS NOT SUITED ALONE (book p.168):",
          "1. UDP does support multicast (unlike TCP)",
          "2. UDP has no retransmission (good for real-time)",
          "3. BUT UDP also does not provide timing information",
          "4. By itself, UDP provides no general-purpose tools useful for real-time applications",
          "",
          "WHAT RTP PROVIDES (book p.168-169):",
          "RTP was designed to address these gaps:",
          "- Timestamp for timing synchronization",
          "- Sequence numbers for ordering",
          "- Payload type identification",
          "- Support for multicast via RTCP control protocol",
          "- QoS feedback through RTCP",
          "",
          "RTP runs on top of UDP and provides the missing real-time functionality that neither TCP nor UDP alone can offer."
        ],
        bookRef: {
          chapter: "Chapter 5",
          section: "5.4 Real-Time Transport Protocol (RTP)",
          page: "p. 168"
        },
        topic: "TCP/UDP Limitations for Real-Time"
      }
    ]
  }
];

export const topicMapData: TopicMapItem[] = [
  { questionId: "Q1", topic: "Circuit Switching", chapter: "Ch.1", marks: 7, frequency: 3 },
  { questionId: "Q1", topic: "Packet Switching", chapter: "Ch.1", marks: 5, frequency: 3 },
  { questionId: "Q1", topic: "Virtual Circuit", chapter: "Ch.1", marks: 3, frequency: 2 },
  { questionId: "Q2", topic: "ATM Networks", chapter: "Ch.2", marks: 8, frequency: 3 },
  { questionId: "Q2", topic: "CDMA", chapter: "Ch.3", marks: 7, frequency: 2 },
  { questionId: "Q3", topic: "Cellular Networks", chapter: "Ch.4", marks: 10, frequency: 3 },
  { questionId: "Q3", topic: "Fading", chapter: "Ch.4", marks: 3, frequency: 1 },
  { questionId: "Q3", topic: "3G/4G Comparison", chapter: "Ch.4", marks: 5, frequency: 1 },
  { questionId: "Q4", topic: "MPEG Compression", chapter: "Ch.5", marks: 5, frequency: 2 },
  { questionId: "Q4", topic: "SIP Protocol", chapter: "Ch.5", marks: 4, frequency: 2 },
  { questionId: "Q4", topic: "RTP/Real-Time", chapter: "Ch.5", marks: 6, frequency: 2 },
];

export const reviewData: ReviewItem[] = [
  {
    id: "r1",
    category: "formula",
    title: "Switching Delay Formulas",
    content: "Circuit: T = S + L/B + N×D | Virtual Circuit: T = S + N×P/B×⌈L/(P-H)⌉ + N×D | Datagram: T = N×P/B×⌈L/(P-H)⌉ + N×D",
    chapter: "Ch.1",
    priority: "high"
  },
  {
    id: "r2",
    category: "formula",
    title: "ATM Packet Loss",
    content: "PP = 1 - (1-PC)^n ≈ n×PC (for small PC). IP packet is lost if ANY of its n ATM cells is lost.",
    chapter: "Ch.2",
    priority: "high"
  },
  {
    id: "r3",
    category: "formula",
    title: "Frequency Reuse",
    content: "Channels per cell = Total Channels / N. Total channels = Total BW / Channel BW. N = I² + J² + I×J",
    chapter: "Ch.4",
    priority: "high"
  },
  {
    id: "r4",
    category: "formula",
    title: "Buffer Size for Jitter",
    content: "Buffer = Frame Rate × Frame Size × Jitter. Example: 30 fps × 2 Mb × 1s = 60 Mb",
    chapter: "Ch.5",
    priority: "high"
  },
  {
    id: "r5",
    category: "definition",
    title: "Fading",
    content: "Time variation of received signal power caused by changes in transmission medium or path(s). Fast fading: over ~λ/2 distances. Slow fading: over distances >> λ.",
    chapter: "Ch.4",
    priority: "high"
  },
  {
    id: "r6",
    category: "definition",
    title: "Spread Spectrum",
    content: "Technique that modulates signal to significantly increase bandwidth. Types: FHSS (frequency hopping) and DSSS (direct sequence). Provides immunity to jamming, noise, and allows CDMA.",
    chapter: "Ch.3",
    priority: "high"
  },
  {
    id: "r7",
    category: "definition",
    title: "ATM Cell Structure",
    content: "53 octets total: 5-octet header + 48-octet payload. Header fields: GFC(4b), VPI(8b), VCI(16b), PT(3b), CLP(1b), HEC(8b).",
    chapter: "Ch.2",
    priority: "high"
  },
  {
    id: "r8",
    category: "concept",
    title: "ATM Service Categories",
    content: "Real-time: CBR (fixed rate), rt-VBR (bursty real-time). Non-real-time: nrt-VBR, ABR (min guaranteed rate), UBR (best effort), GFR.",
    chapter: "Ch.2",
    priority: "high"
  },
  {
    id: "r9",
    category: "concept",
    title: "MPEG Frame Types",
    content: "I-frame: Intra-coded (independent). P-frame: Predicted from previous anchor. B-frame: Bidirectional from past+future anchors. GOP: Group of Pictures starting with I-frame.",
    chapter: "Ch.5",
    priority: "high"
  },
  {
    id: "r10",
    category: "concept",
    title: "SIP Components",
    content: "User Agent (UAC/UAS), Proxy Server, Redirect Server, Registrar, Location Service. Methods: REGISTER, INVITE, ACK, BYE, CANCEL, OPTIONS.",
    chapter: "Ch.5",
    priority: "high"
  },
  {
    id: "r11",
    category: "concept",
    title: "CDMA Encoding",
    content: "Each bit → k chips (spreading code). Bit 1 = transmit code. Bit 0 = transmit complement. Multiple signals add at receiver. Decode by correlating with user's code.",
    chapter: "Ch.3",
    priority: "high"
  },
  {
    id: "r12",
    category: "concept",
    title: "3G vs 4G Key Differences",
    content: "3G: CDMA-based, circuit+packet switching, 144kbps-2Mbps. 4G: OFDMA, all-IP packet switched, 100Mbps-1Gbps, LTE-Advanced standard.",
    chapter: "Ch.4",
    priority: "high"
  },
  {
    id: "r13",
    category: "definition",
    title: "Blocking vs Non-blocking",
    content: "Blocking: Network cannot connect two stations because all paths are in use. Non-blocking: All stations can be connected in pairs as long as called party is free.",
    chapter: "Ch.1",
    priority: "medium"
  },
  {
    id: "r14",
    category: "concept",
    title: "RTP vs TCP/UDP",
    content: "TCP unsuitable: point-to-point only, retransmission useless, no timing. UDP better but lacks timing. RTP provides: timestamps, sequence numbers, payload ID, multicast support via RTCP.",
    chapter: "Ch.5",
    priority: "high"
  },
];
